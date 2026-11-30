/**
 * @fileoverview Smoke checks to run from the editor after each deploy.
 * They read the configuration and database; they don't change anything.
 */

/**
 * Runs every check and logs PASS or FAIL for each.
 * @return {{passed: number, failed: number, results: string[]}} Summary.
 */
function runSmokeChecks() {
  requireOwner_();
  const results = [];
  let failed = 0;

  /**
   * Records one check.
   * @param {string} name What was checked.
   * @param {function(): (boolean|string)} test Returns true, or a failure reason.
   */
  function check(name, test) {
    let outcome;
    try {
      outcome = test();
    } catch (err) {
      outcome = err.message;
    }
    if (outcome === true) {
      results.push('PASS  ' + name);
    } else {
      failed++;
      results.push('FAIL  ' + name + (outcome ? ': ' + outcome : ''));
    }
  }

  check('DB_SPREADSHEET_ID is set', function () {
    return !!PropertiesService.getScriptProperties().getProperty('DB_SPREADSHEET_ID') || 'missing';
  });

  check('Time zone is America/Phoenix', function () {
    return Session.getScriptTimeZone() === 'America/Phoenix' || Session.getScriptTimeZone();
  });

  Object.keys(SCHEMA).forEach(function (table) {
    check('Tab ' + table + ' has every column', function () {
      const sheet = DB.spreadsheetForSetup().getSheetByName(table);
      if (!sheet) return 'tab missing; run setupDatabase()';
      const headers = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0].map(String);
      const missing = columnsFor_(table).filter(function (c) { return headers.indexOf(c) === -1; });
      return !missing.length || 'missing ' + missing.join(', ');
    });
  });

  check('At least one active Admin', function () {
    return DB.readAll('Users').some(function (u) { return String(u.roles).indexOf('Admin') !== -1; }) || 'none found';
  });

  check('Setting app_name is filled in', function () {
    return !!DB.getSetting('app_name', '') || 'blank';
  });

  check('Setting support_contact is filled in', function () {
    return !!DB.getSetting('support_contact', '') || 'blank';
  });

  console.log(results.join('\n'));
  return { passed: results.length - failed, failed: failed, results: results };
}
