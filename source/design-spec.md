# Maricopa Signals — Design Specification
*(working title — rename freely once you land on something you like)*

Owner: [Your name], STEM Initiatives, Rio Salado College / ARC co-chair
Status: Draft for PD working group review — Fall build cycle
Last updated: 2026-07-29

---

## 1. Overview

Maricopa Signals is a district-wide, always-on tool for collecting **signals of change** —
concrete, current, surprising examples of how the future is already showing up today —
contributed by anyone at Maricopa, and organized against a growing library of **drivers of
change**. It's built to be used both as a live training exercise (for people learning the IFTF
Foresight Essentials practice) and as an ongoing horizon-scanning habit for the district.

In later phases, it becomes an input to strategic planning: AI-assisted clustering surfaces
emerging themes across hundreds of individually-submitted signals, and administrators can
query that corpus on demand when doing planning work.

## 2. Grounding: IFTF Foresight Essentials

This project deliberately reuses the vocabulary and templates already used in Maricopa's
foresight training, so the app reinforces training rather than introducing a competing
framework:

- **Signal** — a concrete, current, surprising example of change (not a broad trend).
  Documented as: Title, What (factual description), So What (interpretation), Source,
  Related Drivers.
- **Driver** — a large, long-term underlying direction of change (may span STEEP: Society,
  Technology, Economy, Environment, Politics).
- The app's data model mirrors this directly — see the Functional Specification for field-level
  detail.

## 3. Vision & Goals

- Build a shared, cumulative habit of horizon-scanning across all of Maricopa, not just
  within individual training cohorts.
- Lower the barrier to practicing "signal spotting" so it's something people do continuously,
  not just during a workshop.
- Create a real, growing evidence base (signals + drivers) that can eventually feed
  AI-assisted insight generation for strategic planning — timed well against the district's
  newly released strategic priorities and the working groups forming around them.
- Give students real project-building experience in future phases, if capacity allows.

## 4. Users & Scope by Phase

| Phase | Who can contribute | Why |
|---|---|---|
| Phase 1 (Fall build) | Faculty & staff only | Google Workspace auth naturally scopes to the internal "Maricopa" org; students sit in a separate, external org. Organizationally, Maricopa also isn't yet set up to support student contributors (moderation, guidance, etc.). |
| Phase 2 (Spring cohort) | Faculty & staff only | Same constraint; first live cohort is PD/training-focused, not general-public. |
| Future (not yet scheduled) | Possibly students | Requires solving authentication for an external-org population, plus organizational readiness (see Open Questions). Not a Fall/Spring goal — explicitly deferred. |

**This is an intentional, honest scope decision, not an oversight.** Early pitches to the PD
group and administrators should describe this as "faculty and staff first, with student
participation as a considered future phase" rather than promising fully open access
immediately.

## 5. Design Principles & Key Tensions

### Open posting over gatekeeping
Signals post immediately with no pre-approval. Quality and relevance are surfaced by the
community (see rating concept in Functional Spec) rather than filtered by a moderator. This
matches how a healthy signals-sharing culture already works informally in the department's
existing Google Space, which has stayed professional and productive without formal
moderation.

### Real names, softened by framing (not anonymity, for now)
Contributors sign in with their real Maricopa identity. To protect the "uncomfortable
conversations" that good foresight work needs, the app leans on **framing and contributor
guidelines** rather than anonymity as the primary tool:

- A short contributor charter, shown at submission, states plainly that a signal is a report
  of something observed happening in the world — not a personal opinion or institutional
  position.
- An **optional "Post anonymously" toggle** exists as a secondary safety valve for
  individual sensitive cases (stores "Anonymous" plus safe default values for
  fields that would otherwise expose identity), but framing is the primary
  design lever, not anonymity-by-default.

### Prototype-first, not moderation-heavy
Given this is a one-person-built project, the design deliberately avoids anything that
requires real-time human attention. Review of flagged content and proposed drivers happens
on a **2–3 week batch cadence**, not continuously. Expected moderation volume is low, since
Phase 1/2 scope is faculty and staff only.

### Speculative features are shown, not built
Where a feature's value is uncertain (e.g., the relevance-rating system), it appears in the UI
as a visible but **disabled/grayed-out placeholder**. This lets the PD working group react to
the *idea* during buy-in conversations without committing build time to something that might
not be worth developing. Use this pattern liberally for other "maybe" features as they come up
(e.g., AI-clustering hooks, driver-suggestion flows).

## 6. Phased Roadmap

| Phase | What | Target |
|---|---|---|
| 1. Prototype | Google Workspace (Forms/Sheets/Apps Script) or GitHub Pages + JSON files, Google Sign-In restricted to Maricopa faculty/staff org | Fall (this build cycle) |
| 2. Pitch & buy-in | Present prototype to PD working group; use it to argue for institutional resourcing (dev time, hosting) | End of Fall |
| 3. First live cohort | Real usage begins with a training cohort | Spring |
| 4. Real web app | Migrate off spreadsheet/JSON storage to a proper database; ideally hosted on Maricopa's own infrastructure (pending separate IT proposal) | After Spring, timeline uncertain — depends on IT approval |
| 5. Organization layer | Tagging, driver-library curation workflow, browsing/filtering matures | After real corpus exists |
| 6. AI layer | Auto-clustering of signals into emerging themes (first priority); later, trend detection and "So what"/driver suggestions | Only once there's a meaningful signal corpus — not a Fall/Spring deliverable |
| 7. Strategic planning integration | On-demand query/report tool for administrators, aligned to each college's own planning cadence | Long-term |

## 7. Success Criteria by Phase

- **Fall (Phase 1):** A working prototype exists and is usable enough to demo. Success =
  getting it in front of the PD group and securing buy-in to keep going — not adoption
  numbers yet.
- **Spring (first cohort):** Defer precise metrics until after the prototype is in front of
  people; revisit this section once real usage data exists. Directional signals worth
  watching: number of active contributors, spread across colleges (even within
  faculty/staff), and whether any signals get referenced in actual planning conversations.
- **Longer-term:** Reach across all 10 colleges (once student/broader access is solved),
  and evidence that signals/drivers are actually informing strategic planning
  conversations tied to the district's strategic priorities.

## 8. Sustainability & Governance

- **You are currently the sole builder and maintainer.** Everything in this spec is designed
  to minimize the need for your real-time attention: batch review cadence, low expected
  moderation volume (faculty/staff-only scope), and speculative features gated behind
  placeholders rather than built speculatively.
- **Driver library curation** needs a lightweight process: submitters can propose new
  drivers; you (or a small future team) approve/merge them on the same batch cadence as
  content review, rather than in real time.
- **Student developer involvement** is a hoped-for future step (real-world project
  experience for students), not a dependency — plan and document the build (see Functional
  Spec) so a student could realistically onboard into it later.
- **AI-assisted triage** of flagged content is a plausible future step once volume justifies
  it — escalate only genuinely ambiguous/egregious cases to a human.

## 9. Open Questions / Risk Log

Tracked here so they don't get lost, and revisited as the project matures.

| Risk | Status |
|---|---|
| Auth split between faculty/staff (internal Google org) and students (external org) blocks student participation | Acknowledged, deferred — Phase 1/2 explicitly scoped to faculty/staff only |
| Real-name attribution could chill "uncomfortable but important" signals | Addressed via contributor framing/charter + optional anonymous toggle as backup |
| A single relevance score could wash out genuinely divergent relevance across roles/colleges | Deferred — rating feature shown as disabled placeholder in Phase 1 to gather feedback before building |
| Solo maintenance workload | Addressed via batch review cadence, low-touch defaults, future AI triage, and possible future student developer involvement |
| Phase 2 hosting depends on a separate, uncertain IT approval process | Interim path identified (GitHub Pages/JSON via Maricopa's GitHub Enterprise/Academy access), with the caveat that it has no real access control beyond obscurity (not search-indexed) and no database support |
| Accessibility (WCAG/508) compliance | Not yet designed for explicitly — should be a stated requirement once this moves beyond a personal prototype into an institutionally-adopted tool |
| AI clustering has a cold-start problem | Explicitly sequenced *after* a real corpus exists — not a Fall/Spring goal |

## 10. Timeline

- **Fall:** Design and build Phase 1 prototype (with Claude Code assistance); present to PD
  working group for buy-in and resourcing.
- **Spring:** First training cohort uses the live tool.
- **After Spring:** Migration to a real web app/database, contingent on the separate IT
  hosting proposal's outcome.
