# Skill: Working within Google Workspace and Apps Script limits

**When to use this skill:** planning or building anything in the `apps-script-webapp` profile that uses Sheets at scale, triggers, email, calendars, or Drive files.

## What to know

**Where things live**

- Project files live on the area's shared drive (named in `docs/areas/<area>/AREA.md`, for example `RSC STEM Labs` or the ARC shared drive), not in someone's My Drive, so they survive staff changes. The `personal` area is the exception until someone else relies on the tool. Put each app's spreadsheets, archive files, and Apps Script projects in one folder.
- District departmental accounts have email only, no Calendar or Workspace apps. Apps therefore run under a person's account (the deploying account). Plan for handoff (ADR-007, `docs/RUNBOOK.md`).

**Limits that shape designs** (check Google's current "Quotas for Google Services" page before relying on an exact number)

- A single execution stops after 6 minutes. Bulk jobs process in batches and can resume where they stopped.
- Triggers have a daily total runtime, and email has a daily recipient limit per account. Digests beat one email per event.
- `CacheService` values are limited to about 100 KB each and expire in at most 6 hours. Cache lookup tables (users, settings), not whole tables of records.
- `PropertiesService` is for small configuration values and counters, not data.
- Spreadsheet calls are slow; one `getValues()` of a whole tab is much faster than many small reads. Keep active tabs small with an archive job.

**Web apps**

- `google.script.run` can't send or return `Date` objects; send ISO strings. It also can't call functions whose names end with `_`, which is how server helpers stay private.
- HtmlService pages run in a sandboxed iframe. Use `<base target="_top">` so links open normally.
- `Session.getActiveUser().getEmail()` returns the visitor's email when the visitor is in the same Workspace organization as the deploying account. All ten colleges and the District Office are one organization, so an app deployed to *Anyone within Maricopa County Community College District* identifies employees at every college. Student `@maricopa.edu` accounts are outside it (ADR-005).
- Don't read anything from an email's domain. People move between colleges, one account can carry addresses from several colleges, and district system changes have shown old domains (such as `riomail.maricopa.edu`) as a person's primary address. Match people against every address on file, and keep their college in the app's data.
- After changing `appsscript.json` scopes, the deploying account must authorize again by running any function in the editor.

**Calendar and email**

- Create calendar events with `CalendarApp.getCalendarById(id)`, where the ID comes from Settings. Store each event's ID on the record so it can be updated or deleted later.
- Add guests with `event.addGuest(email)` and decide in the TAD whether guests get invitations.
- Send email with `MailApp.sendEmail({to, subject, htmlBody, body})`. Always include a plain-text `body`, use real headings and link text in `htmlBody`, and link to the record in the app rather than repeating its details (ADR-001, ADR-004).
- Each service you add needs its scope in `appsscript.json` and a row in the TAD's "Google services and scopes" table.

**Triggers**

- Create time-driven triggers in code (`ScriptApp.newTrigger(...)`) from an owner-only setup function, so they can be recreated after a handoff. List them in the runbook.
- Triggers run as the account that created them.

## Checklist

- [ ] Every Google service used is in the TAD with its scope.
- [ ] Any job that could exceed 6 minutes processes in batches.
- [ ] Email volume per day is estimated in the TAD.
- [ ] Triggers are created by code and listed in the runbook.
- [ ] Files are on a shared drive.
