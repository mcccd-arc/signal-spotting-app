# ADR-003: Every project picks one track and one profile, and the profile sets its defaults

- **Status:** Accepted
- **Date:** 2026-10-30 (universal version; first written 2026-10-17 for STEM Initiatives)
- **Applies to:** every project built from this template

## Context

Gordon's work produces two kinds of things. Some projects are **builds**: one-screen tools for students or the public, or internal apps that keep records for staff, committees, or himself. Others are **documents**: workshops, reports, proposals, plans, procedures, newsletters, and announcements. Both go better when the open questions are answered in writing before the work starts, but they ask different questions.

Spec-driven work goes best when the platform or format questions are settled before the interview, so the conversation is about *what* to make and *for whom*, not *which framework* or *which layout*. A profile does that for one kind of project.

## Decision

Each project chooses **one track** and **exactly one profile** at the start of the interview.

| Track | Starts with | Then | Deliverable lives in |
|---|---|---|---|
| **Build** | `docs/SPEC.md` (EARS requirements) | `docs/TAD.md` → `docs/TASKS.md` → code | `builds/<project-name>/` |
| **Document** | `docs/BRIEF.md` (ADR-009) | `docs/OUTLINE.md` → (optional) `docs/TASKS.md` → draft | `builds/<project-name>/` |

A profile is a folder in `profiles/` with:

- `PROFILE.md`: when to use it, the decisions it makes ahead of time, the layout, how to produce or deploy it, and a checklist before calling it done;
- `TAD.md` (build profiles) or `OUTLINE.md` (document profiles): the planning template for that kind of project;
- `starter/` (optional): files copied into the project when it starts.

Current profiles:

| Track | Profile | For | Default form |
|---|---|---|---|
| Build | `embed` | One-screen tools with no stored data | One HTML file, no dependencies (ADR-002) |
| Build | `apps-script-webapp` | Internal apps that keep records, have roles, or send notices | Google Apps Script web app, a Google Sheet database, deployed by clasp through GitHub Actions |
| Document | `workshop` | Hands-on or discussion sessions, trainings, conference talks | Facilitator guide, participant materials, optional slides |
| Document | `report` | Reports, proposals, white papers, board updates, grant concepts, web pages of guidance | One document with a summary up front |
| Document | `plan` | Project plans, workflows, SOPs, charters, rebuild kits | Step-by-step document with owners, dates, and decision points |
| Document | `communication` | Newsletters, announcements, emails, calls for participation | One message with one call to action |

Profiles under consideration (add one when a real project needs it): `sheets-automation`, `static-site`, `artifact` (a Claude artifact with capabilities), and `presentation` (a stand-alone deck).

Rules:

- **The profile's defaults are decisions already made.** The AI does not reopen them during the interview. If a project needs something different, record it as a new ADR in that project.
- **Pick the simplest profile that meets the need.** If the embed works, use the embed. If a short email works, don't write a report.
- **Area values fill in the blanks** (ADR-008). Profiles say "the area's sign-in organization" or "the area's brand"; the project's `AREA.md` supplies the value.
- **Template ADRs apply to every profile** where they fit: ADR-001 (accessibility), ADR-004 (data, privacy, and secrets), ADR-005 (access and identity, builds), ADR-006 (brand), ADR-007 (ownership and handoff), ADR-008 (areas), and ADR-009 (document track, documents).

## Consequences

**Positive:**

- The interview stays short: a couple of questions pick the area, track, and profile, and those answer the platform or format questions.
- Each kind of project gets a planning template that asks the right things.
- New profiles can be added by copying a profile folder.

**Negative:**

- More files to maintain. A change to a shared rule has to be checked against each profile.
- The defaults are opinions. Revisit them when one stops fitting how the work is done.

## Requirements (EARS)

| ID | Requirement |
|---|---|
| P1 | Each project shall record its track and exactly one profile in `docs/SPEC.md` (build) or `docs/BRIEF.md` (document). |
| P2 | When the plan is written, it shall start from `profiles/<profile>/TAD.md` (build) or `profiles/<profile>/OUTLINE.md` (document). |
| P3 | The AI shall not ask about technology or format choices the chosen profile already makes. |
| P4 | If a project departs from a profile default, then the project shall record the change and the reason in a new ADR. |
| P5 | Before a deliverable counts as done, it shall pass the checklist in `profiles/<profile>/PROFILE.md`. |
