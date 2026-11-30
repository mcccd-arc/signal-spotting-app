/**
 * @fileoverview One-time and repeatable setup, run from the Apps Script editor.
 *
 * setupDatabase() creates any missing tabs and columns from SCHEMA, adds the
 * default settings, and makes the person running it the first Admin when the
 * Users tab is empty. It never deletes or reorders anything, so it is safe to
 * run again after adding a table or column to SCHEMA.
 */

/** Settings every app starts with. Add project settings in the TAD and here. */
const DEFAULT_SETTINGS = [
  { key: 'app_name', value: 'Project App', description: 'Shown in the page title and header.' },
  { key: 'support_contact', value: '', description: 'Email shown on the access-not-granted page.' }
];

/**
 * Creates or updates tabs to match SCHEMA. Run from the editor as the project owner.
 * @return {string[]} What was changed.
 */
function setupDatabase() {
  requireOwner_();
  const ss = DB.spreadsheetForSetup();
  const changes = [];

  Object.keys(SCHEMA).forEach(function (table) {
    const wanted = columnsFor_(table);
    let sheet = ss.getSheetByName(table);
    if (!sheet) {
      sheet = ss.insertSheet(table);
      changes.push('Created tab ' + table);
    }
    const lastCol = sheet.getLastColumn();
    const current = lastCol ? sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(String) : [];
    const missing = wanted.filter(function (c) { return current.indexOf(c) === -1; });
    if (missing.length) {
      sheet.getRange(1, current.length + 1, 1, missing.length).setValues([missing]);
      changes.push(table + ': added columns ' + missing.join(', '));
    }
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, sheet.getLastColumn()).setFontWeight('bold');
  });

  const settings = DB.getSettings();
  const owner = Session.getEffectiveUser().getEmail();
  DEFAULT_SETTINGS.forEach(function (s) {
    if (settings[s.key] === undefined) {
      DB.setSetting(s.key, s.value, owner, s.description);
      changes.push('Added setting ' + s.key);
    }
  });

  if (!DB.readAll('Users', { includeInactive: true }).length) {
    DB.insert('Users', { email: owner.toLowerCase(), name: owner, roles: 'Admin' }, owner);
    changes.push('Added ' + owner + ' as the first Admin');
  }

  console.log(changes.length ? changes.join('\n') : 'Nothing to change.');
  return changes;
}

