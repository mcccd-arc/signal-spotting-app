/**
 * @fileoverview The data layer. This is the only file that touches
 * SpreadsheetApp. Everything else reads and writes records through `DB`.
 *
 * - Reads load a whole tab with one getValues() call and are remembered for
 *   the rest of the execution.
 * - Writes run inside a script lock, re-read the tab first, write with
 *   setValues(), and add rows to AuditLog.
 * - Values going to the browser are made safe for google.script.run: Dates
 *   become ISO strings.
 * - Records are soft-deleted with is_active = FALSE.
 *
 * DB is an object rather than top-level functions so the browser cannot call
 * it directly through google.script.run. Only api_* functions are exposed.
 */

const DB = (function () {
  /** Tab contents loaded during this execution, keyed by tab name. */
  let memo = {};
  /** The open spreadsheet for this execution. */
  let spreadsheet = null;
  /** How many withLock_ calls are active, so nested writes reuse one lock. */
  let lockDepth = 0;

  const SETTINGS_CACHE_KEY = 'settings:v1';
  const CACHE_SECONDS = 600;
  const LOCK_WAIT_MS = 30000;
  const AUDIT_VALUE_LIMIT = 2000;

  /**
   * Opens the project spreadsheet named in Script Properties.
   * @return {GoogleAppsScript.Spreadsheet.Spreadsheet} The database spreadsheet.
   */
  function spreadsheet_() {
    if (!spreadsheet) {
      const id = PropertiesService.getScriptProperties().getProperty('DB_SPREADSHEET_ID');
      if (!id) {
        throw new Error('DB_SPREADSHEET_ID is not set in Script Properties. See docs/RUNBOOK.md.');
      }
      spreadsheet = SpreadsheetApp.openById(id);
    }
    return spreadsheet;
  }

  /**
   * Returns the sheet for a table.
   * @param {string} table Tab name.
   * @return {GoogleAppsScript.Spreadsheet.Sheet} The sheet.
   */
  function sheet_(table) {
    const sh = spreadsheet_().getSheetByName(table);
    if (!sh) throw new Error('Missing tab "' + table + '". Run setupDatabase() from the editor.');
    return sh;
  }

  /**
   * Loads a table's headers and rows, using this execution's copy if present.
   * @param {string} table Tab name.
   * @param {boolean=} fresh True to ignore the remembered copy.
   * @return {{sheet: GoogleAppsScript.Spreadsheet.Sheet, headers: string[], rows: Array<Array<*>>}}
   */
  function load_(table, fresh) {
    if (!fresh && memo[table]) return memo[table];
    const sh = sheet_(table);
    const values = sh.getDataRange().getValues();
    const headers = values.length ? values[0].map(function (h) { return String(h).trim(); }) : [];
    memo[table] = { sheet: sh, headers: headers, rows: values.slice(1) };
    return memo[table];
  }

  /**
   * Converts a sheet value into one that google.script.run can return.
   * @param {*} value Cell value.
   * @return {*} The value, with Dates as ISO strings.
   */
  function toClient_(value) {
    return value instanceof Date ? value.toISOString() : value;
  }

  /**
   * Reads TRUE, "TRUE", or "true" as true; everything else as false.
   * @param {*} value Cell value.
   * @return {boolean} Whether the value means true.
   */
  function isTrue_(value) {
    return value === true || String(value).toUpperCase() === 'TRUE';
  }

  /**
   * Turns a row array into a record object.
   * @param {string[]} headers Column names.
   * @param {Array<*>} row Cell values.
   * @return {Object} The record, ready to send to the browser.
   */
  function toRecord_(headers, row) {
    const rec = {};
    headers.forEach(function (h, i) {
      if (!h) return;
      rec[h] = h === 'is_active' ? isTrue_(row[i]) : toClient_(row[i]);
    });
    return rec;
  }

  /**
   * Makes a value safe to write. Strings that start with =, +, or @ would be
   * read by Sheets as formulas, so they are stored as plain text.
   * @param {*} value Value from a record.
   * @return {*} The value to write.
   */
  function toCell_(value) {
    if (value === undefined || value === null) return '';
    if (typeof value === 'string' && /^[=+@]/.test(value)) return "'" + value;
    return value;
  }

  /**
   * Turns a record object into a row array in header order.
   * @param {string[]} headers Column names.
   * @param {Object} rec The record.
   * @return {Array<*>} Cell values.
   */
  function toRow_(headers, rec) {
    return headers.map(function (h) { return toCell_(rec[h]); });
  }

  /**
   * Returns the row index (0-based, not counting the header) of a record.
   * @param {{headers: string[], rows: Array<Array<*>>}} t Loaded table.
   * @param {string} idField ID column name.
   * @param {string} id ID to find.
   * @return {number} The index, or -1.
   */
  function indexOf_(t, idField, id) {
    const col = t.headers.indexOf(idField);
    if (col === -1) throw new Error('Table has no "' + idField + '" column.');
    for (let i = 0; i < t.rows.length; i++) {
      if (String(t.rows[i][col]) === String(id)) return i;
    }
    return -1;
  }

  /**
   * Returns the next ID for a table, such as KEY-0005. IDs are never reused,
   * even after rows are archived, because the counter lives in Script Properties.
   * Must be called inside withLock_.
   * @param {string} table Tab name.
   * @param {{headers: string[], rows: Array<Array<*>>}} t Freshly loaded table.
   * @return {string} The new ID.
   */
  function nextId_(table, t) {
    const def = SCHEMA[table];
    const props = PropertiesService.getScriptProperties();
    const key = 'seq_' + table;
    const col = t.headers.indexOf(def.id);
    let max = Number(props.getProperty(key) || 0);
    t.rows.forEach(function (row) {
      const m = String(row[col]).match(/(\d+)$/);
      if (m) max = Math.max(max, Number(m[1]));
    });
    const next = max + 1;
    props.setProperty(key, String(next));
    return def.prefix + '-' + String(next).padStart(4, '0');
  }

  /**
   * Shortens a value for the audit log.
   * @param {*} value Any value.
   * @return {string} Text no longer than the audit limit.
   */
  function auditText_(value) {
    const text = typeof value === 'object' && value !== null && !(value instanceof Date)
      ? JSON.stringify(value)
      : String(toClient_(value === undefined || value === null ? '' : value));
    return text.length > AUDIT_VALUE_LIMIT ? text.slice(0, AUDIT_VALUE_LIMIT) + '…' : text;
  }

  /**
   * Appends entries to AuditLog in one write.
   * @param {Array<{entity: string, entityId: string, action: string, field?: string, oldValue?: *, newValue?: *}>} entries
   * @param {string} actor Email of the person making the change.
   */
  function writeAudit_(entries, actor) {
    if (!entries.length) return;
    const t = load_('AuditLog', true);
    const now = new Date();
    const rows = entries.map(function (e) {
      return toRow_(t.headers, {
        at: now,
        user: actor,
        entity: e.entity,
        entity_id: e.entityId,
        action: e.action,
        field: e.field || '',
        old: auditText_(e.oldValue),
        new: auditText_(e.newValue)
      });
    });
    t.sheet.getRange(t.sheet.getLastRow() + 1, 1, rows.length, t.headers.length).setValues(rows);
    delete memo.AuditLog;
  }

  /**
   * Clears caches that depend on a table after it changes.
   * @param {string} table Tab name that changed.
   */
  function afterWrite_(table) {
    delete memo[table];
    if (table === 'Users') clearUserCache_();
    if (table === 'Settings') CacheService.getScriptCache().remove(SETTINGS_CACHE_KEY);
  }

  /**
   * Runs a function while holding the script lock. Nested calls share one lock.
   * @param {function(): *} fn The work to do.
   * @return {*} Whatever fn returns.
   */
  function withLock_(fn) {
    if (lockDepth > 0) return fn();
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(LOCK_WAIT_MS)) {
      throw new Error('The app is busy saving someone else\'s change. Please try again in a moment.');
    }
    lockDepth++;
    memo = {};
    try {
      return fn();
    } finally {
      SpreadsheetApp.flush();
      lockDepth--;
      lock.releaseLock();
    }
  }

  /**
   * Changes fields on a record. Shared by update and setActive.
   * @param {string} table Tab name.
   * @param {string} id Record ID.
   * @param {Object} changes Fields to change.
   * @param {string} actor Email of the person making the change.
   * @param {string} action Audit action name.
   * @return {Object} The updated record.
   */
  function change_(table, id, changes, actor, action) {
    const def = SCHEMA[table];
    if (!def || !def.id) throw new Error('Table "' + table + '" does not support updates by ID.');
    return withLock_(function () {
      const t = load_(table, true);
      const index = indexOf_(t, def.id, id);
      if (index === -1) throw new Error('Record ' + id + ' was not found.');
      const before = toRecord_(t.headers, t.rows[index]);
      const after = Object.assign({}, before);
      const protectedFields = [def.id, 'created_at', 'created_by', 'updated_at', 'updated_by'];
      const audit = [];

      Object.keys(changes).forEach(function (field) {
        if (protectedFields.indexOf(field) !== -1) return;
        if (t.headers.indexOf(field) === -1) throw new Error('Unknown field "' + field + '" on ' + table + '.');
        const oldValue = before[field];
        const newValue = changes[field];
        if (auditText_(oldValue) === auditText_(newValue)) return;
        after[field] = newValue;
        audit.push({ entity: table, entityId: id, action: action, field: field, oldValue: oldValue, newValue: newValue });
      });

      if (!audit.length) return before;
      after.updated_at = new Date();
      after.updated_by = actor;
      const changedFields = audit.map(function (a) { return a.field; });
      // Keep the original cell values for fields that did not change, so Dates stay Dates.
      const row = t.headers.map(function (h, i) {
        const changed = changedFields.indexOf(h) !== -1 || h === 'updated_at' || h === 'updated_by';
        return changed ? toCell_(after[h]) : t.rows[index][i];
      });
      t.sheet.getRange(index + 2, 1, 1, t.headers.length).setValues([row]);
      writeAudit_(audit, actor);
      afterWrite_(table);
      return toRecord_(t.headers, t.headers.map(function (h) { return after[h]; }));
    });
  }

  return {
    /**
     * Returns every record in a table.
     * @param {string} table Tab name.
     * @param {{includeInactive?: boolean}=} options Set includeInactive to see soft-deleted records.
     * @return {Object[]} Records.
     */
    readAll: function (table, options) {
      const t = load_(table);
      const includeInactive = options && options.includeInactive;
      const hasActive = t.headers.indexOf('is_active') !== -1;
      return t.rows
        .filter(function (row) { return row.some(function (v) { return v !== ''; }); })
        .map(function (row) { return toRecord_(t.headers, row); })
        .filter(function (rec) { return includeInactive || !hasActive || rec.is_active; });
    },

    /**
     * Returns records that match a test.
     * @param {string} table Tab name.
     * @param {function(Object): boolean} test Returns true for records to keep.
     * @param {{includeInactive?: boolean}=} options As in readAll.
     * @return {Object[]} Matching records.
     */
    query: function (table, test, options) {
      return this.readAll(table, options).filter(test);
    },

    /**
     * Returns one record by ID, or null.
     * @param {string} table Tab name.
     * @param {string} id Record ID.
     * @return {?Object} The record.
     */
    findById: function (table, id) {
      const def = SCHEMA[table];
      const t = load_(table);
      const index = indexOf_(t, def.id, id);
      return index === -1 ? null : toRecord_(t.headers, t.rows[index]);
    },

    /**
     * Adds records to a table in one write and returns them with their IDs.
     * @param {string} table Tab name.
     * @param {Object[]} records New records (without ID or standard fields).
     * @param {string} actor Email of the person making the change.
     * @return {Object[]} The saved records.
     */
    insertMany: function (table, records, actor) {
      const def = SCHEMA[table];
      if (!def) throw new Error('Unknown table: ' + table);
      return withLock_(function () {
        const t = load_(table, true);
        const now = new Date();
        const audit = [];
        const saved = records.map(function (record) {
          const rec = Object.assign({}, record);
          if (def.id) rec[def.id] = nextId_(table, t);
          if (def.standard !== false) {
            rec.is_active = true;
            rec.created_at = now;
            rec.created_by = actor;
            rec.updated_at = now;
            rec.updated_by = actor;
          }
          audit.push({ entity: table, entityId: def.id ? rec[def.id] : '', action: 'create', newValue: record });
          return rec;
        });
        const rows = saved.map(function (rec) { return toRow_(t.headers, rec); });
        if (rows.length) {
          t.sheet.getRange(t.sheet.getLastRow() + 1, 1, rows.length, t.headers.length).setValues(rows);
        }
        writeAudit_(audit, actor);
        afterWrite_(table);
        return saved.map(function (rec) {
          return toRecord_(t.headers, t.headers.map(function (h) { return rec[h]; }));
        });
      });
    },

    /**
     * Adds one record and returns it with its ID.
     * @param {string} table Tab name.
     * @param {Object} record New record.
     * @param {string} actor Email of the person making the change.
     * @return {Object} The saved record.
     */
    insert: function (table, record, actor) {
      return this.insertMany(table, [record], actor)[0];
    },

    /**
     * Changes fields on a record. ID and created/updated fields can't be changed.
     * @param {string} table Tab name.
     * @param {string} id Record ID.
     * @param {Object} changes Fields to change.
     * @param {string} actor Email of the person making the change.
     * @return {Object} The updated record.
     */
    update: function (table, id, changes, actor) {
      return change_(table, id, changes, actor, 'update');
    },

    /**
     * Soft-deletes (active = false) or restores (active = true) a record.
     * @param {string} table Tab name.
     * @param {string} id Record ID.
     * @param {boolean} active New state.
     * @param {string} actor Email of the person making the change.
     * @return {Object} The updated record.
     */
    setActive: function (table, id, active, actor) {
      return change_(table, id, { is_active: !!active }, actor, active ? 'restore' : 'deactivate');
    },

    /**
     * Runs several writes as one locked unit, so no one else's change lands in between.
     * @param {function(): *} fn The work to do, using DB methods.
     * @return {*} Whatever fn returns.
     */
    transaction: function (fn) {
      return withLock_(fn);
    },

    /**
     * Returns all settings as a key/value object, cached for ten minutes.
     * @return {Object<string, string>} Settings.
     */
    getSettings: function () {
      const cache = CacheService.getScriptCache();
      const hit = cache.get(SETTINGS_CACHE_KEY);
      if (hit) return JSON.parse(hit);
      const settings = {};
      this.readAll('Settings').forEach(function (s) {
        if (s.key) settings[String(s.key).trim()] = s.value;
      });
      cache.put(SETTINGS_CACHE_KEY, JSON.stringify(settings), CACHE_SECONDS);
      return settings;
    },

    /**
     * Returns one setting, or a fallback when it isn't set.
     * @param {string} key Setting name.
     * @param {*=} fallback Value to use when the setting is blank or missing.
     * @return {*} The value.
     */
    getSetting: function (key, fallback) {
      const value = this.getSettings()[key];
      return value === undefined || value === '' ? fallback : value;
    },

    /**
     * Creates or changes a setting.
     * @param {string} key Setting name.
     * @param {*} value New value.
     * @param {string} actor Email of the person making the change.
     * @param {string=} description What the setting is for (used when creating it).
     */
    setSetting: function (key, value, actor, description) {
      withLock_(function () {
        const t = load_('Settings', true);
        const keyCol = t.headers.indexOf('key');
        const valueCol = t.headers.indexOf('value');
        const index = t.rows.findIndex(function (row) { return String(row[keyCol]).trim() === key; });
        let oldValue = '';
        if (index === -1) {
          t.sheet.getRange(t.sheet.getLastRow() + 1, 1, 1, t.headers.length)
            .setValues([toRow_(t.headers, { key: key, value: value, description: description || '' })]);
        } else {
          oldValue = t.rows[index][valueCol];
          t.sheet.getRange(index + 2, valueCol + 1).setValue(toCell_(value));
        }
        writeAudit_([{ entity: 'Settings', entityId: key, action: index === -1 ? 'create' : 'update', field: 'value', oldValue: oldValue, newValue: value }], actor);
        afterWrite_('Settings');
      });
    },

    /**
     * Gives setup code direct access to the spreadsheet. Don't use elsewhere.
     * @return {GoogleAppsScript.Spreadsheet.Spreadsheet} The database spreadsheet.
     */
    spreadsheetForSetup: function () {
      return spreadsheet_();
    }
  };
})();
