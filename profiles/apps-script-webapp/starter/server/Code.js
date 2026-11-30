/**
 * @fileoverview Serves the web app page.
 */

/**
 * Serves the app to signed-in users on the allow list, and an
 * access-not-granted page to everyone else (ADR-005).
 * @param {GoogleAppsScript.Events.DoGet} e The request.
 * @return {GoogleAppsScript.HTML.HtmlOutput} The page.
 */
function doGet(e) {
  const user = getCurrentUser_();
  const appName = DB.getSetting('app_name', 'Project App');
  let template;
  if (user) {
    template = HtmlService.createTemplateFromFile('ui/Index');
    template.user = user;
  } else {
    template = HtmlService.createTemplateFromFile('ui/AccessDenied');
    template.contact = DB.getSetting('support_contact', '');
  }
  template.appName = appName;
  template.orgName = ORG_NAME;
  template.blockedDomains = BLOCKED_DOMAINS.join(',');
  return template.evaluate()
    .setTitle(appName)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Inserts another HTML file into a template. Use only for files in ui/.
 * @param {string} name File name without extension, such as 'ui/Styles'.
 * @return {string} The file's contents.
 */
function include(name) {
  return HtmlService.createHtmlOutputFromFile(name).getContent();
}
