# ADR-004: Store only the data the project needs, keep it in the area's Workspace, and never commit secrets

- **Status:** Accepted
- **Date:** 2026-10-30 (universal version; first written 2026-10-17 for STEM Initiatives)
- **Applies to:** every project built from this template

## Context

Projects in every area touch information about people: staff, faculty, adjunct faculty, committee members, grant participants, industry contacts, idea submitters, and sometimes students. Student education records are protected by FERPA. Personnel and contact details are not public either.

Repositories are rarely as private as they feel. An `internal` repository in a Maricopa GitHub Enterprise organization is visible to everyone in the enterprise, not only the team. A repository on a personal account can be made public with one click. So code and documentation must never hold personal data or secrets, even when the app or document itself does.

Projects also have secrets: the clasp login used by GitHub Actions, API keys, and webhook URLs. Committing one, even to a private repository, is the most common way small projects get compromised.

## Decision

**Data**

- Store only what a requirement in `docs/SPEC.md`, or a need in `docs/BRIEF.md`, calls for. A build's TAD lists every field stored, where, who can see it, and how long it is kept.
- Each project records its **data level** in the SPEC or BRIEF:

  | Level | Examples | Where it may live |
  |---|---|---|
  | **Public** | Program info, course names, published schedules, published guidance | Anywhere, including GitHub Pages and public web pages |
  | **Internal** | Staff and member names and emails, rosters, keys, inventory, vendor info, industry contacts, draft proposals, budget strings | The area's Google Workspace and shared drive (`AREA.md`), behind sign-in (ADR-005) |
  | **Protected** | Student education records (grades, enrollment, ID numbers), health details, personnel evaluations | Not stored by projects made from this template unless approved in writing by the appropriate college or district office; link to the official system instead |

- Student IDs, grades, Social Security numbers, and medical details are never stored without that approval.
- Data never goes in the repository: no exported sheets, sample rows with real names, screenshots of real records, or real rosters in `docs/areas/*/reference/`. Use invented sample data. Describe a spreadsheet by its tabs and column headers, not its rows.
- Every project that stores data has a backup or archive plan and a way to export it, written in the TAD.

**Repository visibility**

- Use the visibility in the area's Defaults table. Repositories on a personal account (`ExploreLearnMake`) are **private** by default.
- A repository is made public only for a public deliverable (such as an embed on GitHub Pages), and only after checking that it holds nothing internal. Record that check in the TAD.

**Secrets**

- Secrets live in **GitHub Actions secrets** (for automation) or **Apps Script Script Properties** (for the running app). Local copies live in files listed in `.gitignore`.
- The repository holds example files with placeholder values (`.clasp.json.example`) so setup is documented without the values.
- The AI never writes a real secret into a tracked file, a commit message, a prompt, an issue, a skill, or an area file.
- Every secret has a named owner in `docs/RUNBOOK.md`, plus how to rotate it.

## Consequences

- Apps can be real record-keeping tools, and documents can draw on real context, with the reasons for each piece of data written down.
- Projects that would need protected data stop at the SPEC or BRIEF stage until the right office approves it. That is intended.

## Requirements (EARS)

| ID | Requirement |
|---|---|
| D1 | The project shall store only data that a SPEC requirement or BRIEF need calls for. |
| D2 | The SPEC or BRIEF shall record the project's data level (public, internal, or protected). |
| D3 | When a project stores data, the TAD shall list each stored field, where it lives, who can see it, how long it is kept, and how it is backed up or archived. |
| D4 | The repository shall not contain personal data, real records, passwords, API keys, tokens, or other secrets. |
| D5 | If a project would store protected data, then work shall stop after the SPEC or BRIEF until written approval is recorded in an ADR. |
| D6 | If a project stores internal or protected data, then it shall require sign-in to the area's domain before showing or changing that data (ADR-005). |
| D7 | Where a repository is public, it shall contain only public-level content. |
