/**
 * @fileoverview Functions the browser may call with google.script.run.
 *
 * Rules (PROFILE.md):
 * - Every api_* function calls requireRole_() first.
 * - Validate every input here, even if the browser also checks it.
 * - Return plain objects; throw Error with a message a user can understand.
 * - As the app grows, move each module's functions to its own file
 *   (for example, server/keys.js with api_assignKey).
 */

/**
 * Returns what the first screen needs.
 * @return {{user: {email: string, name: string, roles: string[]}, appName: string}}
 */
function api_getBootstrap() {
  const user = requireRole_();
  return {
    user: { email: user.email, name: user.name, roles: user.roles },
    appName: DB.getSetting('app_name', 'Project App')
  };
}

/**
 * Lists all users, including inactive ones. Admin only.
 * @return {Object[]} User records.
 */
function api_listUsers() {
  requireRole_('Admin');
  return DB.readAll('Users', { includeInactive: true });
}

/**
 * Adds a user or changes an existing one. Admin only.
 * @param {{user_id?: string, email: string, name: string, roles: string[], is_active?: boolean}} input
 * @return {Object} The saved user record.
 */
function api_saveUser(input) {
  const actor = requireRole_('Admin');
  const errors = validateUser_(input);
  if (errors.length) throw new Error(errors.join(' '));

  const record = {
    email: String(input.email).trim().toLowerCase(),
    name: String(input.name).trim(),
    roles: input.roles.join(', ')
  };

  const existing = DB.readAll('Users', { includeInactive: true })
    .filter(function (u) { return String(u.email).toLowerCase() === record.email; })[0];

  if (input.user_id) {
    if (existing && existing.user_id !== input.user_id) {
      throw new Error('Another user already has the email ' + record.email + '.');
    }
    if (input.user_id === actor.userId && input.roles.indexOf('Admin') === -1) {
      throw new Error('You can\'t remove your own Admin role.');
    }
    const changes = Object.assign({}, record);
    if (typeof input.is_active === 'boolean') changes.is_active = input.is_active;
    return DB.update('Users', input.user_id, changes, actor.email);
  }
  if (existing) throw new Error(record.email + ' is already a user.');
  return DB.insert('Users', record, actor.email);
}

/**
 * Checks a user form on the server.
 * @param {*} input The values sent from the browser.
 * @return {string[]} Error messages; empty when valid.
 */
function validateUser_(input) {
  const errors = [];
  if (!input || typeof input !== 'object') return ['Nothing was sent.'];
  const email = String(input.email || '').trim().toLowerCase();
  if (!email) errors.push('Enter an email address.');
  else if (!/^[^@\s]+@[^@\s]+$/.test(email)) errors.push('Enter a full email address.');
  else if (isBlockedEmail_(email)) {
    errors.push('Student accounts (' + BLOCKED_DOMAINS.join(', ') + ') can\'t sign in. Use the person\'s employee email.');
  }
  if (!String(input.name || '').trim()) errors.push('Enter a name.');
  if (!Array.isArray(input.roles) || !input.roles.length) errors.push('Choose at least one role.');
  else if (input.roles.some(function (r) { return ROLES.indexOf(r) === -1; })) errors.push('Unknown role.');
  return errors;
}
