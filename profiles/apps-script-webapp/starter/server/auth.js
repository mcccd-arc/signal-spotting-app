/**
 * @fileoverview Who is signed in, and what they may do (ADR-005).
 *
 * Every api_* function calls requireRole_() before touching data. The Users
 * table is cached for ten minutes; DB clears the cache whenever Users changes.
 */

/**
 * The area's Google Workspace organization, shown on the access page (ADR-005).
 * Copy it from the Defaults table in docs/areas/<area>/AREA.md. The deployment's
 * "Who has access" setting is what keeps people outside the organization out;
 * this name is only for display.
 */
const ORG_NAME = 'Maricopa County Community College District';

/**
 * Email domains that can never sign in: a safety net in case the deployment
 * setting is ever widened by mistake. @maricopa.edu is the student domain, which
 * sits outside the district's employee organization. Access is never granted by
 * domain; the Users table decides who gets in. Constants, not Settings, so an
 * admin can't change them.
 */
const BLOCKED_DOMAINS = ['@maricopa.edu'];
const USER_CACHE_KEY = 'users:v2';
const USER_CACHE_SECONDS = 600;

/**
 * Returns the signed-in user if they are allowed in, otherwise null.
 * Identity comes from the session, never from the browser.
 * @return {?{email: string, name: string, roles: string[], userId: string}} The user.
 */
function getCurrentUser_() {
  const email = String(Session.getActiveUser().getEmail() || '').trim().toLowerCase();
  if (!email || isBlockedEmail_(email)) return null;
  const entry = loadUsers_()[email];
  if (!entry || !entry.active) return null;
  return { email: entry.email, name: entry.name, roles: entry.roles, userId: entry.userId };
}

/**
 * Throws unless the signed-in user is allowed in and has at least one of the
 * given roles. With no roles, any active user passes.
 * @param {...string} roles Roles that may continue.
 * @return {{email: string, name: string, roles: string[], userId: string}} The user.
 */
function requireRole_(...roles) {
  const user = getCurrentUser_();
  if (!user) throw new Error('Access not granted. Contact the app owner if you need access.');
  if (roles.length && !roles.some(function (r) { return user.roles.indexOf(r) !== -1; })) {
    throw new Error('You don\'t have permission to do that.');
  }
  return user;
}

/**
 * Checks whether a user has a role.
 * @param {{roles: string[]}} user The user from requireRole_.
 * @param {string} role Role name.
 * @return {boolean} True when the user has the role.
 */
function hasRole_(user, role) {
  return !!user && user.roles.indexOf(role) !== -1;
}

/**
 * Throws unless the code is being run by the account that owns the
 * deployment, such as from the Apps Script editor. Used to protect setup and
 * maintenance functions that have to be callable from the editor's Run menu.
 */
function requireOwner_() {
  const active = String(Session.getActiveUser().getEmail() || '').toLowerCase();
  const effective = String(Session.getEffectiveUser().getEmail() || '').toLowerCase();
  if (!active || active !== effective) {
    throw new Error('Run this from the Apps Script editor as the project owner.');
  }
}

/**
 * Checks whether an email uses a domain that can never sign in.
 * @param {string} email Lowercase email.
 * @return {boolean} True when the email ends in a blocked domain.
 */
function isBlockedEmail_(email) {
  return BLOCKED_DOMAINS.some(function (d) { return email.endsWith(d); });
}

/**
 * Loads the Users table as a map keyed by every lowercase email on file, from cache when possible.
 * @return {Object<string, {userId: string, name: string, roles: string[], active: boolean}>} Users.
 */
function loadUsers_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get(USER_CACHE_KEY);
  if (hit) return JSON.parse(hit);
  const map = {};
  DB.readAll('Users', { includeInactive: true }).forEach(function (u) {
    const email = String(u.email || '').trim().toLowerCase();
    if (!email) return;
    const entry = {
      email: email,
      userId: u.user_id,
      name: u.name || '',
      roles: String(u.roles || '').split(',').map(function (r) { return r.trim(); }).filter(String),
      active: u.is_active === true
    };
    // One person can have several addresses (a move between colleges, an old
    // primary address shown by a district system). Match any of them, but
    // always record changes under the main email.
    [email].concat(String(u.other_emails || '').split(',')).forEach(function (addr) {
      const a = String(addr).trim().toLowerCase();
      if (a && !map[a]) map[a] = entry;
    });
  });
  cache.put(USER_CACHE_KEY, JSON.stringify(map), USER_CACHE_SECONDS);
  return map;
}

/** Forgets the cached Users table. DB calls this after any change to Users. */
function clearUserCache_() {
  CacheService.getScriptCache().remove(USER_CACHE_KEY);
}
