# SPEC: Signal Spotting App

- **Owner:** Gordon Inman, Strategic Foresight Community of Practice [CONFIRM: title] (project lead)
- **Contributors:** Colleagues across the Maricopa colleges, through the Community of Practice. This is a collaborative project (ADR-100); names are kept out of this public repository.
- **Status:** In review
- **Last updated:** 2026-11-30

## Area

- **Primary area:** foresight (see `docs/areas/README.md` and ADR-008)
- **Also involves:** none
- **Departures from area defaults:** The repository lives in the `mcccd-arc` organization (`mcccd-arc/signal-spotting-app`) instead of `ExploreLearnMake`, and it is **public** instead of private, so colleagues can collaborate on it (ADR-100). It may hold only public-level content (ADR-004, D7); the check is recorded in `docs/TAD.md`. The technology setup is undecided (OQ-1).

## Purpose

Give employees across the Maricopa colleges one place to add, browse, and connect signals of change to drivers of change, so foresight training has a live practice space and the shared collection can later inform strategic planning.

## Profile

- **Track:** Build
- **Project profile:** **Undecided** (OQ-1). Working assumption: a static site on GitHub Pages with JSON data and a small write service. That setup matches no current profile (`static-site` is a candidate in ADR-003). The template default for this kind of app is `apps-script-webapp`.
- **Why this profile:** The app must remember records, know who is signed in, and give people different permissions, which `profiles/README.md` sends to `apps-script-webapp`. The project owner wants a programming faculty reviewer's input before choosing a platform.

## Users and roles

| Role | Who | What they can do |
|---|---|---|
| Contributor | Any signed-in Maricopa employee (Phase 1: faculty and staff only) | Browse, add signals, propose drivers, report signals |
| Maintainer | The project owner and a named backup | Everything a Contributor can do, plus manage the driver library, resolve reports, manage roles, and export data |

- **Sign-in organization:** Maricopa County Community College District Google Workspace (employees at all ten colleges and the District Office). Students sign in with `@maricopa.edu` accounts, which are outside it, so students are out of scope for Phase 1. A future student phase needs its own project ADR (ADR-005).
- **Device and setting:** Mostly a laptop or desktop, at a desk or during a training session. Some use on phones.
- **What they already know:** Mixed. Some have taken IFTF Foresight Essentials training; many are new to foresight vocabulary. Audiences range from beginners to administrators, so forms and labels use plain language and define terms.

## Requirements

Each requirement is one testable behavior, written in EARS. IDs are grouped by module. Priorities are proposed for review: the source documents had none.

### Sign-in and access

| ID | Requirement | Priority |
|---|---|---|
| AUTH-1 | The System shall require sign-in with a Maricopa Workspace account before showing any signal, driver, or user data. | P0 |
| AUTH-2 | If the signed-in account is outside the Maricopa Workspace organization or uses the student domain, then the System shall show an access-not-granted page and no data. | P0 |
| AUTH-3 | When an employee signs in for the first time, the System shall [OQ-2: create a Contributor record for them automatically / show access-not-granted until a Maintainer adds them]. | P0 |
| AUTH-4 | When any action that reads or changes data runs, the System shall check the caller's role on the server before continuing. | P0 |
| AUTH-5 | The System shall take the user's identity from the sign-in session and never from anything the user types. | P0 |
| AUTH-6 | When a user signs in for the first time, the System shall ask them to choose their college or office and role, and store the answers in their user record. | P1 |

### Submitting signals

| ID | Requirement | Priority |
|---|---|---|
| SUB-1 | The System shall require a Title, a What description, a Source, and one Category for every signal. | P0 |
| SUB-2 | The System shall treat So What and Related Drivers as optional. | P0 |
| SUB-3 | If a required field is missing, then the System shall block the submission and name each missing field in text beside that field. | P0 |
| SUB-4 | When a valid signal is submitted, the System shall publish it immediately, without pre-approval, and confirm that it was saved. | P0 |
| SUB-5 | The System shall give every signal a unique ID that never changes, and record who submitted it and when. | P0 |
| SUB-6 | The System shall show the contributor charter on the submission form: a signal reports something observed in the world, not a personal opinion or an institutional position. | P0 |
| SUB-7 | The System shall explain on the submission form that What is factual and specific (an example, not a broad trend) and that So What is interpretation. | P1 |
| SUB-8 | The System shall show a short privacy notice on the submission form saying what is collected and who can see it. | P1 |

### Anonymous posting (pending OQ-3)

| ID | Requirement | Priority |
|---|---|---|
| ANON-1 | Where anonymous posting is included (OQ-3), the System shall offer a "Post anonymously" option on the submission form. | P1 |
| ANON-2 | Where anonymous posting is included and the contributor chooses it, the System shall show "Anonymous" to readers in place of their name, college, and role. | P1 |

### Browsing

| ID | Requirement | Priority |
|---|---|---|
| BROWSE-1 | The System shall list all signals in a browsable list. | P0 |
| BROWSE-2 | When a user selects a signal, the System shall show its full detail, including the names of its linked drivers. | P0 |
| BROWSE-3 | The System shall let users filter the list by Category and by Related Driver. | P0 |
| BROWSE-4 | The System shall let users filter the list by college and by date range. | P1 |
| BROWSE-5 | The System shall let users search signal Titles and What descriptions by text. | P1 |
| BROWSE-6 | The System shall show the driver library as its own browsable list. | P1 |
| BROWSE-7 | While the signal list is long enough to slow loading, the System shall load it in pages. | P2 |

### Relevance rating (placeholder only)

| ID | Requirement | Priority |
|---|---|---|
| RATE-1 | The System shall show a star-based "relevance to your work" control, visibly disabled, on every signal detail view. | P1 |
| RATE-2 | The System shall not store or process any relevance rating. | P0 |

### Driver library

| ID | Requirement | Priority |
|---|---|---|
| DRV-1 | The System shall offer only Approved drivers in the Related Drivers field. | P0 |
| DRV-2 | When a Maintainer adds or edits a driver, the System shall save it as Approved. | P0 |
| DRV-3 | When a Contributor proposes a driver (name, description, optional STEEPLED category), the System shall save it as Proposed and keep it out of the library and the Related Drivers field. | P1 |
| DRV-4 | When a Maintainer approves a Proposed driver, the System shall add it to the library as Approved. | P1 |

### Reporting and review

| ID | Requirement | Priority |
|---|---|---|
| REPORT-1 | The System shall offer a "Report this signal" action on every signal detail view, labeled for spam or abuse and separate from the rating control. | P1 |
| REPORT-2 | When a user reports a signal, the System shall require a reason and save the report as Pending for batch review. | P1 |
| REPORT-3 | The System shall not change, hide, or remove a signal because it was reported. | P0 |
| REPORT-4 | When a Maintainer resolves a Pending report, the System shall record the outcome: no action, or signal removed. | P1 |
| REPORT-5 | When a report is resolved as signal removed, the System shall remove the signal from every view. | P1 |

### Data integrity and records

| ID | Requirement | Priority |
|---|---|---|
| DATA-1 | If a signal, driver proposal, or report fails server-side validation, then the System shall reject it and save nothing. | P0 |
| DATA-2 | When any record is created or changed, the System shall record who made the change and when. | P0 |
| DATA-3 | The System shall let a Maintainer export all stored data. | P1 |

### Quality

| ID | Requirement | Priority |
|---|---|---|
| NFR-1 | The System shall meet WCAG 2.2 AA (ADR-001) and be fully operable by keyboard. | P0 |
| NFR-2 | The System shall keep every credential on the server side, never in code sent to the browser or in the repository. | P0 |

Priorities: **P0** required for first release, **P1** should have, **P2** nice to have.

### EARS patterns

- **Ubiquitous** (always true): The `<system>` shall `<response>`.
- **Event-driven:** When `<trigger>`, the `<system>` shall `<response>`.
- **State-driven:** While `<state>`, the `<system>` shall `<response>`.
- **Unwanted behavior:** If `<condition>`, then the `<system>` shall `<response>`.
- **Optional feature:** Where `<feature is included>`, the `<system>` shall `<response>`.

## Data

- **Data level (ADR-004):** Internal. Signals, driver proposals, reports, and user records (names, work emails, college, role) of district employees.
- **What it must remember:** Signals (title, what, so what, source, category, related drivers, submitter, date); drivers and driver proposals; reports and their outcomes; user records (name, work email, college or office, role, active); a record of who changed what and when. The TAD decides how and where.
- **Where it must not live:** In this repository (ADR-004 D4). Real signals, names, and exports never go in tracked files; sample data is invented.
- **What it must never store:** Student education records, student IDs, grades, Social Security numbers, medical details.
- **Retention, backup, and export:** Undecided (OQ-4). The TAD must list each stored field, who can see it, how long it is kept, and how it is backed up (ADR-004 D3).

## Accessibility criteria

- Every form control has a visible label and an accessible name. Hints and errors are linked to their fields and described in text, never by color alone.
- Status messages (saved, rejected, reported) are announced without moving focus.
- The disabled rating control is exposed as unavailable and its purpose is stated in text, not only by graying it out.
- Filters, search, paging, and every action work by keyboard alone, in a logical focus order.
- Signal lists and detail views use semantic headings, lists, and tables.

## Out of scope

- A working relevance rating (storing, averaging, or showing a breakdown by college or role)
- AI clustering of signals into themes, AI-drafted So What text, AI-suggested drivers, and trend detection over time (AI help with analyzing and categorizing signals is under discussion: OQ-10)
- An on-demand report or query tool for administrators
- Student or other non-employee access
- AI-assisted moderation triage
- Browsing without signing in
- A move to a different database or hosting setup (a later phase)

## Done when

- [ ] Every P0 requirement above passes when tested by hand.
- [ ] The project meets ADR-001 (keyboard pass, automated scan, screen reader spot check).
- [ ] The project uses the Maricopa district brand tokens (ADR-006).
- [ ] OQ-1 is resolved and recorded in an ADR, and the project passes the checklist in the chosen profile's `PROFILE.md`.
- [ ] The repository holds no real signals, names, or other personal data (ADR-004).
- [ ] The contributor charter and privacy notice wording is approved by the project owner.
- [ ] `docs/RUNBOOK.md` is complete (ADR-007).

## Open questions

| # | Question | Owner |
|---|---|---|
| OQ-1 | **Technology setup.** Working assumption: GitHub Pages + JSON files + a small write service. Template default: `apps-script-webapp` (Apps Script + a Google Sheet on the CoP shared drive). Decide before development, after review by a programming faculty member. Decision criteria and concerns follow this table. | Gordon and collaborators, with a programming faculty reviewer [CONFIRM: who] |
| OQ-2 | **Who gets in.** Auto-add any signed-in district employee as a Contributor (departs from the template's allow-list default and needs a project ADR), or keep an allow list a Maintainer manages? | Gordon |
| OQ-3 | **Anonymous posting.** The template requires recording who made every change (ADR-005 I5). Options: show "Anonymous" to readers but keep authorship in a Maintainer-only record; truly anonymous with no record (needs a project ADR); or drop the option. Whatever is chosen, the form must say who can still see authorship. Depends on OQ-1. | Gordon |
| OQ-4 | **Retention and backup.** How long are signals and user records kept, and how are they backed up and exported? | Gordon |
| OQ-5 | **First drivers.** Who writes the starting driver library, and from what source (for example IFTF's drivers or the CoP's own)? | Gordon |
| OQ-6 | **Seeding from the CoP Google Space.** Whose names appear as submitters on imported items, and do the original posters need to agree? | Gordon |
| OQ-7 | **Final category list.** Source examples: Workforce, Pedagogy, Funding/Policy, Student Life, Technology, Other. Confirm, and decide how they map to the STEEPLED tags in the area file. | Gordon |
| OQ-8 | **Repository.** Decided 2026-11-30: `mcccd-arc/signal-spotting-app`, public, with more than one org owner (ADR-100). | Gordon |
| OQ-10 | **Ideas from collaborators.** Decide for each whether it belongs in Phase 1, a later phase, or not at all: (a) a browser extension that sends the current page's link, title, and highlighted text to the submission form; (b) AI that suggests a category, STEEPLED tags, related drivers, and links to the district's strategic plan goals for a person to confirm (needs a district-approved AI tool, because the data is internal); (c) a mobile app, possibly starting as a phone-friendly web app that can be added to the home screen. Each one affects OQ-1 (technology) and OQ-2 (sign-in). | Gordon, with collaborators |
| OQ-9 | **Names and contacts.** The exact name of the CoP shared drive, Gordon's title in the CoP, and the support contact for the app (all [CONFIRM] in the area file). | Gordon |

### OQ-1: decision criteria

Whatever setup is chosen should:

1. Keep real signals and names out of the repository (ADR-004 D4).
2. Require Maricopa sign-in before any data is shown, reads included (ADR-004 D6, ADR-005 I1).
3. Need no IT hosting approval for Phase 1.
4. Survive the owner leaving, with a documented handoff (ADR-007).
5. Be maintainable by a small group of colleagues working with AI assistants, none of whom is a full-time developer.
6. Let student developers help with the code without seeing real data.

### OQ-1: concerns about the working assumption (GitHub Pages + JSON + write service)

Why it is the working assumption: it is free, familiar to collaborators and students (the whole project is a repository), fits the Claude Code workflow, and JSON is easy to hand to an AI later. Concerns for the reviewer:

1. **Real data in the repository.** Signals and contributor names would sit in JSON files in the repo, which ADR-004 D4 forbids. Using it would need a project ADR, or the data would have to live outside the repo.
2. **Reads cannot require sign-in on a public site.** A public Pages site serves its JSON to anyone with the URL, so AUTH-1 cannot be met. A private or internal Pages site is limited by GitHub Enterprise membership, not Maricopa Workspace, so many district employees may not be able to reach it. This repository is public (OQ-8), so a Pages site built from it would be public, and signal data must never be stored in it. Whether Pages in the `mcccd-arc` organization can be restricted to signed-in enterprise members is unconfirmed.
3. **Git history is permanent.** Every submission is a commit. Removing a reported signal (REPORT-5) would not remove it from history, which matters for sensitive content and for any anonymity promise.
4. **A write service is a second system.** A static site cannot write. A small service must verify the Google sign-in token and commit to the repo with a stored token. That is a credential with write access to maintain, and someone has to own the account it runs on (ADR-007).
5. **Concurrent writes.** Two people submitting at once can collide in a single JSON file. The service needs retry logic, or one file per signal.
6. **Identity is split.** Sign-in would be Google, but any repository or Pages access control would be GitHub. Two identity systems for one user base is more to explain and support.
7. **Attribution and anonymity live in the service.** The service always sees who is calling, so any anonymity promise depends on what it records and what the repo history keeps (OQ-3).

Other setups to raise with the reviewer: `apps-script-webapp` (template default; data in a Sheet on the org-owned CoP shared drive, org sign-in built in, but tied to the deploying account and limited by Apps Script quotas), a hybrid with a static front end calling a back end the reviewer prefers, or anything the reviewer knows that meets the criteria above.
