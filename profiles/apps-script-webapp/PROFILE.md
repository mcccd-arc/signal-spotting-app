# Profile: apps-script-webapp

**When to use it:** an internal app that has to remember records, know who is using it, give different people different permissions, or send email and calendar invites. Lab scheduling, key tracking, inventory, partner contacts, grant trackers, committee rosters, mini-grant applications, and personal trackers all fit here.

**Decided by:** ADR-003, with ADR-004 (data), ADR-005 (access), ADR-006 (brand), ADR-007 (handoff), and ADR-008 (area) applying in full. The area's `AREA.md` supplies the sign-in organization, shared drive, brand, and GitHub home.

## Decisions already made

- **Platform:** a Google Apps Script web app (V8 runtime) served with `HtmlService`. Plain JavaScript with JSDoc. No front-end framework, bundler, or TypeScript.
- **Database:** one Google Sheet, stored on the area's shared drive (My Drive for a `personal` tool). One tab per table, header row of column names, one record per row. Users never get access to the sheet; the app reads and writes it with the deploying account's permission. The spreadsheet's ID lives in Script Properties as `DB_SPREADSHEET_ID`, so the test copy and the live copy use different sheets.
- **Data layer:** all sheet access goes through `server/db.js`. It reads a tab with one `getValues()` call and writes with `setValues()` (never cell by cell), and it is the only file that calls `SpreadsheetApp`.
- **Records:** every table has a stable ID column (prefix + number, such as `KEY-0004`), plus `is_active`, `created_at`, `created_by`, `updated_at`, and `updated_by`. Records are soft-deleted (`is_active = FALSE`), not removed. The one exception is an archive job that copies rows to an archive spreadsheet, checks the counts, and then removes them.
- **Audit:** every create, update, and status change is written to an `AuditLog` tab.
- **Locks:** every write runs inside `LockService.getScriptLock()`.
- **Configuration:** anything an admin might change (calendar ID, notification recipients, lead times, agreement text) lives in a `Settings` tab (key, value, description), not in code.
- **Access (ADR-005):** deployed with *Execute as: Me* and *Who has access* set to the area's Apps Script access setting (for example, *Anyone within Maricopa County Community College District*), which keeps everyone outside the organization out. On every server call, `server/auth.js` refuses the student domain (`BLOCKED_DOMAINS`), checks that the user is active in the `Users` tab (matching their email or any address in `other_emails`), and checks their roles. It never grants access, or decides someone's college, by email domain. The `Users` table is cached with `CacheService` for 10 minutes and the cache is cleared whenever `Users` changes.
- **Interface:** one page (`ui/Index.html`) with partials (`ui/Styles.html`, `ui/Scripts.html`) pulled in with `include()`. The browser calls the server through a promise wrapper around `google.script.run`. Dates are sent to the browser as ISO strings, because `google.script.run` can't return `Date` objects.
- **Brand and accessibility:** the `:root` block from the area's brand skill in `ui/Styles.html` (ADR-006); ADR-001 applies to every screen.
- **Source and deployment:** the repository is the source of truth (ADR-007). Developers work in VS Code with clasp and git. GitHub Actions pushes the code with clasp: the `dev` branch updates the test script, and `main` updates the live script and its fixed web app deployment, so the URL never changes. See `skills/clasp-deploy.md`.
- **Time zone:** `America/Phoenix` in `appsscript.json`.

## What to know

- Read `skills/google-workspace.md` before planning anything with triggers, email, calendars, or large sheets.
- Executions stop after 6 minutes. Long jobs (archiving, bulk imports) process in batches.
- Load one table per screen. Don't send the whole database to the browser.
- Validate every input on the server, even when the browser also checks it.
- Return plain objects and arrays from server functions. Throw `Error` with a message a user can understand; the browser shows it in the page's alert region.
- Never trust an email, role, or user ID sent from the browser. Use `requireRole()`.
- Function names ending in `_` are private to the server and can't be called from the browser. Name every helper that way; only API functions (prefixed `api_`) are callable.
- Escape everything shown in HTML. Templates use `<?= ?>` (escaped), never `<?!= ?>`, except for `include()`.

## Folder layout

```
builds/
  <app-name>/
    README.md              <- what it is and how to run it (not pushed to Apps Script)
    appsscript.json        <- manifest: time zone, scopes, web app settings
    .claspignore           <- pushes only appsscript.json, server/, ui/
    .clasp.json.example    <- copy to .clasp.json locally (ignored by git)
    server/
      Code.js              <- doGet, include()
      auth.js              <- current user, requireRole(), user cache
      db.js                <- the data layer: read, insert, update, soft delete, audit, settings
      schema.js            <- tables, ID prefixes, and columns
      setup.js             <- one-time setup: creates tabs and the first admin
      checks.js            <- smoke checks to run after a deploy
      api.js               <- functions the browser may call (api_*); split by module as the app grows
    ui/
      Index.html           <- the page
      Styles.html          <- brand tokens and styles
      Scripts.html         <- browser code
      AccessDenied.html    <- shown to anyone not allowed in
```

The starter in `profiles/apps-script-webapp/starter/` has all of these. Prompt 04 copies it into `builds/<app-name>/` in the first task.

## Run and deploy

First time (once per project; full steps in `skills/clasp-deploy.md`):

1. Set `ORG_NAME` in `server/auth.js` and the brand `:root` block in `ui/Styles.html` from the area.
2. Create the **test** spreadsheet and the **live** spreadsheet on the area's shared drive.
3. Create two Apps Script projects, **[App] – TEST** and **[App] – LIVE**. In each, set the Script Property `DB_SPREADSHEET_ID` to its spreadsheet's ID.
4. Copy `.clasp.json.example` to `.clasp.json` with the TEST script ID, then run `clasp push` and run `setupDatabase` from the Apps Script editor.
5. Create the web app deployment in each project (**Deploy → New deployment → Web app**).
6. Add the GitHub secret and variables described in `skills/clasp-deploy.md`.

Day to day:

```bash
cd builds/<app-name>
clasp push          # update the TEST script from your computer
clasp open-script   # open the editor to run setup or checks
```

Then open the TEST deployment's URL (or **Deploy → Test deployments**) in the browser. To go live, open a pull request into `main`. When it merges, GitHub Actions updates the LIVE script and deployment.

## Checklist before calling it done

- [ ] Every requirement in the SPEC has passed a manual check, recorded in `docs/TASKS.md`.
- [ ] `runSmokeChecks` passes on the TEST and LIVE scripts.
- [ ] An account not on the `Users` list sees the access-not-granted page; an account without a role can't call a restricted function (try it from the browser console).
- [ ] Every write uses `db.js` (no `SpreadsheetApp` calls elsewhere), runs under a lock, and appears in `AuditLog`.
- [ ] No IDs, emails, or names of real people in the repository; sample data is invented (ADR-004).
- [ ] Every screen passes the ADR-001 checks and uses the area's `--brand-*` tokens (ADR-006).
- [ ] The deployment's access setting matches the area's, and `ORG_NAME` in `server/auth.js` names that organization.
- [ ] `Settings` holds every value an admin might change.
- [ ] The GitHub Actions deploy has run successfully from `main`.
- [ ] `docs/RUNBOOK.md` is complete, including triggers and transfer steps (ADR-007).
