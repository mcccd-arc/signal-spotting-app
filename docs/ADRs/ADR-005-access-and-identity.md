# ADR-005: Internal apps are limited to the area's Workspace organization, with roles checked on the server

- **Status:** Accepted
- **Date:** 2026-11-10 (corrects the 2026-10-30 version, which assumed apps could only reach riosalado.edu accounts; first written 2026-10-17 for STEM Initiatives)
- **Applies to:** every build project that stores internal data or has more than one kind of user

## Context

Internal apps are used by people with different permissions: staff, lead faculty, adjunct faculty, lab technicians, committee members, or only Gordon. Google Workspace already signs these people in, so apps should not build their own logins or passwords.

**All ten Maricopa colleges and the District Office share one Google Workspace organization: Maricopa County Community College District.** Employees sign in with their own college's address (riosalado.edu, mesacc.edu, phoenixcollege.edu, domail.maricopa.edu, and so on), but they are all in the same organization. When a file, Site, form, or app is shared with the organization, the setting always reads *Anyone within Maricopa County Community College District*, and it reaches employees at every college and the District Office. There is no Rio Salado–only setting.

**Students are outside it.** Student accounts use `@maricopa.edu`, which is an external domain to the district's employee organization. An app shared with the organization can't identify students.

**An email address is not a reliable sign of where someone works.** People move between colleges and keep old addresses, one account can carry addresses from several colleges, and district system changes have shown long-retired domains (for example `riomail.maricopa.edu`) as a person's primary address. Checks built on email domains break when that happens.

Hiding a button in the interface does not stop someone from calling the server function behind it, so permissions must be enforced on the server.

## Decision

- **Sign-in:** internal apps are available only to signed-in accounts in the area's Workspace organization. For Apps Script, deploy with *Execute as: Me* and *Who has access: Anyone within Maricopa County Community College District* (or *Only myself* for a personal tool), and never *Anyone*.
- **The deployment setting is the organization boundary.** Code never grants access by email domain. As a safety net it refuses the student domain (`BLOCKED_DOMAINS` in the starter's `server/auth.js`).
- **Allow list:** an app keeps a `Users` table (email, other emails, name, roles, active), or reads an existing roster that plays the same part. The signed-in email is matched against the main email **and** every other address on file. Accounts that aren't listed or are inactive see an "access not granted" page with the area's support contact.
- **Roles are checked on every server call.** The interface hides actions a user can't take, but the server is the authority.
- **Role lookups are cached** for about ten minutes and cleared whenever the allow list changes.
- **Identity comes from the session,** never from a field the user types.
- **A person's college or office comes from the app's data,** never from their email domain.
- **Every change is attributed:** records carry `created_by` and `updated_by`, and changes go to an audit log.
- **People outside the organization** (students, partners such as ASU, the public): if a tool must serve them, the SPEC says so and the project records its approach in a project ADR: a public `embed` that stores nothing, a Google Form, or a separate sign-in design. Never widen access to *Anyone* to get around this.

## Consequences

- District-wide tools (ARC, the Foresight CoP) can serve employees at every college with the normal setup.
- Tools for one department (STEM, ITT) use the same organization-wide setting; their allow list keeps them to the right people.
- No passwords to store or reset.
- Tools for students need a design decision up front, written down in a project ADR.

## Requirements (EARS)

| ID | Requirement |
|---|---|
| I1 | The app shall be reachable only by signed-in accounts in the area's Workspace organization, unless a project ADR records a different approach. |
| I2 | If the signed-in email does not match the main email or any other email of an active allow-list entry, then the app shall show an access-not-granted page and no data. |
| I3 | When any server function runs, the app shall check the caller's role before reading or changing data. |
| I4 | The app shall take the user's identity from the session, not from user input. |
| I5 | When a record is created or changed, the app shall record who made the change and when. |
| I6 | If the app needs a person's college or office, then it shall read it from its own data and shall not infer it from the email domain. |
