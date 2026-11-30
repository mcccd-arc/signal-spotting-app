/**
 * @fileoverview Table definitions for the project spreadsheet.
 *
 * Each key is a tab name. `id` is the ID column (omit for key/value or
 * append-only tabs), `prefix` is the ID prefix, and `columns` lists the
 * project-specific columns in order. Standard columns are added by
 * `columnsFor_()` so every table tracks status and authorship (PROFILE.md).
 *
 * Add a table here, then run `setupDatabase()` again: it adds missing tabs
 * and missing columns, and never deletes anything.
 */

/** Columns every record table carries, after its own columns. */
const STANDARD_COLUMNS = ['is_active', 'created_at', 'created_by', 'updated_at', 'updated_by'];

/** @type {Object<string, {id?: string, prefix?: string, columns: string[], standard?: boolean}>} */
const SCHEMA = {
  Users: {
    id: 'user_id',
    prefix: 'USR',
    columns: ['user_id', 'email', 'other_emails', 'name', 'roles']
  },
  Settings: {
    columns: ['key', 'value', 'description'],
    standard: false
  },
  AuditLog: {
    columns: ['at', 'user', 'entity', 'entity_id', 'action', 'field', 'old', 'new'],
    standard: false
  }
  // Example of a project table:
  // Keys: {
  //   id: 'key_id',
  //   prefix: 'KEY',
  //   columns: ['key_id', 'stamped_number', 'status', 'notes']
  // }
};

/** Roles this app understands. Keep in sync with the TAD's permission table. */
const ROLES = ['Admin'];

/**
 * Returns every column for a table, including standard columns.
 * @param {string} table Tab name from SCHEMA.
 * @return {string[]} Column names in sheet order.
 */
function columnsFor_(table) {
  const def = SCHEMA[table];
  if (!def) throw new Error('Unknown table: ' + table);
  return def.standard === false ? def.columns.slice() : def.columns.concat(STANDARD_COLUMNS);
}
