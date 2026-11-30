# TAD: [App name]

> Technical architecture document for the **apps-script-webapp** profile. Template. Replace everything in [brackets].

## Users and purpose

[Summarize from SPEC.md in two or three sentences.]

## Profile and platform

Profile: **apps-script-webapp**. Decisions in `profiles/apps-script-webapp/PROFILE.md`.

- **Area:** [from SPEC.md] (values in `docs/areas/<area>/AREA.md`)
- **Departures from the profile or area defaults:** [none, or the ADR that records each one]
- **Sign-in organization and access setting:** [from the area, e.g., Maricopa County Community College District / Anyone within Maricopa County Community College District; `ORG_NAME` in `server/auth.js` matches]
- **Repository:** [the area's GitHub home]/[repo-name]
- **Scripts:** [App] – TEST (`dev` branch) and [App] – LIVE (`main` branch)
- **Deploying account:** [whose account the web app runs as]
- **Database spreadsheets:** [file names and folder on the area's shared drive, for TEST and LIVE]
- **Live URL:** [filled in after first deployment]

## Roles and permissions

ADR-005. One row per capability; mark which roles can do it.

| Capability | [Admin] | [Role 2] | [Role 3] |
|---|:-:|:-:|:-:|
| [e.g., View schedule] | ✓ | ✓ | ✓ |
| [e.g., Confirm a request] | ✓ | ✓ | – |

## Modules and components

| Module / component | Responsibility | Requirements covered |
|---|---|---|
| [e.g., Keys] | [Assign, sign, hand off, check in] | [KEY-1 to KEY-8] |
| Data layer (`server/db.js`) | All sheet reads and writes, locks, audit | [all] |
| Auth (`server/auth.js`) | Sign-in check, roles | [ADR-005 I1–I5] |

Every component traces to at least one requirement. Anything that doesn't gets cut.

## Data model

ADR-004. **Data level:** [Internal]

Every table also has `is_active`, `created_at`, `created_by`, `updated_at`, and `updated_by`.

| Tab | ID prefix | Purpose | Key columns |
|---|---|---|---|
| `Users` | `USR` | Access and roles | user_id, email, name, roles |
| `Settings` | – | Configuration | key, value, description |
| `AuditLog` | – | Change history | at, user, entity, entity_id, action, field, old, new |
| [e.g., `Keys`] | [`KEY`] | [Physical keys] | [key_id, stamped_number, status] |

- **Never stored:** [e.g., student IDs, grades, medical details]
- **Retention and archiving:** [what moves to an archive file, when, and how counts are checked]
- **Backup and export:** [e.g., version history on the shared drive, plus a monthly copy of the spreadsheet]

## Server API

Functions the browser may call. Each one calls `requireRole()` first.

| Function | Roles | Does | Requirements |
|---|---|---|---|
| `api_getBootstrap()` | any active user | Returns the user and app settings for the first screen | [R1] |
| [e.g., `api_assignKey(keyId, email)`] | [Admin, Lab Tech] | [Assigns a key and emails a signing link] | [KEY-2] |

## Screens

| Screen | Who sees it | Requirements |
|---|---|---|
| [e.g., Dashboard] | [all roles, with role-specific tiles] | [R1] |

## Settings

| Key | Example value | Used for |
|---|---|---|
| `app_name` | [App name] | Page title and header |
| `support_contact` | [email of the owner] | Shown on the access-not-granted page |
| [e.g., `calendar_id`] | [ID of the shared calendar] | [where events are created] |

## Google services and scopes

| Service | Why | Scope added to `appsscript.json` |
|---|---|---|
| Spreadsheet | Database | `https://www.googleapis.com/auth/spreadsheets` |
| Session email | Identify the user | `https://www.googleapis.com/auth/userinfo.email` |
| [e.g., Calendar] | [Create lab events] | [`https://www.googleapis.com/auth/calendar`] |

## Triggers and notifications

| Trigger or email | When | Function | Recipients |
|---|---|---|---|
| [e.g., Weekly digest] | [Mondays 7 am] | [`sendWeeklyDigest`] | [Lab Tech, Admin] |

## Limits and performance

- [Expected size of the largest tab in a year, and the archive plan that keeps it small]
- [Any job that could approach the 6-minute limit, and how it batches]
- [Daily email volume against the deploying account's quota]

## Constraints

- Accessibility: ADR-001. [Criteria most relevant to this app, e.g., errors linked to fields, status badges with icon and text.]
- Brand: ADR-006, `:root` block from `skills/brand-[name].md` (the area's brand).
- Access: ADR-005.
- [Other limits: part-time staff hours, devices used in the lab]

## Out of scope

- [Carry over from SPEC.md]

## Open questions

- [Anything still undecided]
