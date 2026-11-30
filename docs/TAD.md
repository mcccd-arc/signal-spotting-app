# TAD: Signal Spotting App

> Technical architecture document. Template.
>
> **Start from your profile's TAD instead of this file.** Copy `profiles/<profile>/TAD.md` over this file (prompt 02 does this for you). This generic version is a fallback and shows the sections every profile's TAD shares.

## Users and purpose

[Summarize from SPEC.md in two or three sentences.]

## Profile and platform

- **Area:** [from SPEC.md] (values in `docs/areas/<area>/AREA.md`)
- **Profile:** [from SPEC.md] (decisions in `profiles/<profile>/PROFILE.md`)
- **Departures from the profile or area defaults:** [none, or the ADR that records each one]
- **Runs on:** [browser, Google Apps Script]
- **Hosted at / deployed to:** [e.g., GitHub Pages, an Apps Script web app]
- **Repository:** [the area's GitHub home]/[repo-name]
- **Sign-in organization:** [from the area, or "none" for an embed]

## Components

| Component | Responsibility | Requirements covered |
|---|---|---|
| [e.g., Request form] | [Collects a lab request] | [R1] |
| [e.g., Data layer] | [Reads and writes the sheet] | [R2, R3] |

Every component traces to at least one requirement. Anything that doesn't gets cut.

## Data

ADR-004. Write "Nothing" if the project stores no data.

- **Data level:** [Public | Internal | Protected]

| What is stored | Where | Kept for | Who can see it |
|---|---|---|---|
| [e.g., key number and holder] | [Keys tab in the project spreadsheet] | [permanently] | [Admin, Lab Tech] |

- **Backup, archive, and export:** [how, and how often]
- **Secrets needed:** [names only; values live in GitHub secrets or Script Properties]
- **Where it lives:** [the area's shared drive and folder]

## Constraints

- Accessibility: ADR-001. [List the criteria most relevant to this project.]
- Brand: ADR-006, using `skills/brand-[name].md` from the area.
- Repository visibility: **public** (ADR-004, D7). Content check, 2026-11-30: no secrets, credentials, file or deployment IDs, phone numbers, or real records found. Colleagues' names and internal details of other areas were found in the template's `arc`, `itt`, `stem`, and `personal` area files. Those files were removed and scrubbed from the git history. Repeat this check before every push that adds source material or reference files.
- [Other limits: quotas, devices, network, staff hours]

## Out of scope

- [Carry over from SPEC.md]

## Open questions

- [Anything still undecided]
