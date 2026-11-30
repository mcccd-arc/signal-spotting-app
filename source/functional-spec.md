# Maricopa Signals — Functional Specification
*(working title — companion to design-spec.md)*

Status: Draft for Fall build cycle, intended as a build reference (including for use with
Claude Code)
Last updated: 2026-07-29

---

## 1. Tech Stack by Phase

### Phase 1 — Prototype (Fall)
Two viable paths; pick based on how much you want to lean on Claude Code vs. no-code tools:

**Option A: Google Workspace**
- Form or lightweight Apps Script front end for submission
- Google Sheets as the data store
- Google Sign-In restricted to the Maricopa Workspace domain (naturally scopes access to
  faculty/staff, since students sit in a separate external org)
- Pros: fastest to stand up, zero hosting concerns, familiar to a Maricopa audience
- Cons: harder to evolve into a "real" web app later; Sheets-as-database gets unwieldy past
  a certain point

**Option B: GitHub Pages + JSON**
- Static site hosted via Maricopa's GitHub Enterprise/GitHub Academy access
- JSON files as a flat-file data store (read/written via GitHub API or a small serverless
  function, since GitHub Pages itself is static-only — no server-side database)
- Access control note: GitHub Pages has no built-in auth. Practical mitigation for a
  low-stakes prototype: keep the site unlisted/not indexed by search engines, rather than
  relying on real access control. **This is obscurity, not security** — acceptable for an
  internal Fall prototype, not acceptable once this becomes an institutionally-adopted tool.
- Pros: lets students assist (it's just a repo), fits your Claude Code workflow well, free
- Cons: no real access control, no database, will need replacing as soon as write-volume or
  access requirements grow

**Recommendation:** Prototype in whichever gets you to a demoable state fastest for the PD
pitch. Given you're using Claude Code, Option B may actually be quicker to iterate on, since
it's plain code you and Claude Code can both work in directly — just be explicit with your PD
group that Phase 1 access control is "not indexed" rather than "authenticated."

### Phase 2 — Real web app (post-Spring, timeline TBD)
- Contingent on the outcome of the separate IT hosting proposal.
- Target: hosted on Maricopa's own infrastructure, for institutional continuity (so the
  project isn't lost if you leave, or stuck on a personal account/service).
- Auth: Google OAuth restricted to the Maricopa Workspace domain, carried forward from
  Phase 1 — this avoids needing formal SSO integration, which isn't available.
- Database: a real relational or document database, replacing Sheets/JSON. Design the
  Phase 1 schema (below) with this migration in mind from day one.
- Accessibility: design to WCAG 2.1 AA / Section 508 from the start rather than retrofitting,
  since this is a public higher-ed institution.

## 2. Data Model

### Signal
| Field | Required? | Notes |
|---|---|---|
| Title | Yes | Short descriptive title |
| What | Yes | Factual description only — no interpretation. Must be a specific example, not a broad trend. |
| Source | Yes | Link/citation to where the signal came from |
| So What | No | Interpretation — what's changing, from/to, potential impact |
| Related Drivers | No | Links to one or more entries in the Driver library (structured reference, not free text) |
| Category tag | Yes | Primary: Maricopa/education-specific taxonomy (e.g., workforce, pedagogy, funding/policy, student life, technology). STEEP (Society/Technology/Economy/Environment/Politics) tagging can run as a secondary, backend-only tag — AI-assisted/refined over time, not user-facing at first. |
| Submitter | Auto | Real name via Google sign-in, OR "Anonymous" if the anonymous toggle was used |
| Submitter college/role | Auto (if not anonymous) | Pulled from Google profile/org info; used for rating breakdown display (see below), not shown as a hard requirement to the submitter |
| Timestamp | Auto | |

### Driver (curated library)
| Field | Notes |
|---|---|
| Name | e.g., "Rising drought levels" |
| Description | Underlying factors, direction, and velocity of change — "from → to" framing encouraged |
| STEEP category | Optional structured tag |
| Status | Proposed / Approved — proposed drivers sit in a queue reviewed on the same batch cadence as content moderation |
| Linked signals | Reverse reference — which signals cite this driver |

### Rating (Phase 1: UI placeholder only, non-functional)
- Displayed in the UI as a grayed-out/disabled star rating control, framed as "relevance to
  your work" — **not** a like/dislike.
- Purpose in Phase 1 is solely to gather PD-group feedback on whether it's worth building.
- If built later: store individual ratings plus the rater's college/role (already available
  via Google sign-in), and surface a **breakdown**, not a flat average — e.g., "Rated highly
  relevant by 9 people across 5 colleges." This avoids washing out cases where relevance
  genuinely differs by role (a signal can be a 5 for Enrollment Services and a 1 for a
  Chemistry instructor — that divergence is itself useful information, not noise).

### Anonymous posting
- A "Post anonymously" toggle at submission time.
- When enabled: Submitter name field stores "Anonymous"; Submitter college/role fields
  store safe default/null values rather than exposing anything that could re-identify the
  person indirectly.
- Positioned as a secondary safety valve — the primary mechanism for protecting candid
  submissions is the contributor framing/charter (see Design Spec §5), not anonymity.

## 3. Core User Flows

1. **Submit a signal** — Sign in (Google, Maricopa domain) → fill Title/What/Source
   (required) + optional So What/Related Drivers → choose a required category tag →
   optionally toggle "Post anonymously" → submit (posts immediately, no approval step).
2. **Browse/search signals** — Filter by category, driver, college, date; free-text search
   across Title/What.
3. **View a signal's detail** — Shows all fields, linked drivers, and the (disabled, in
   Phase 1) relevance rating control.
4. **Propose a new driver** — Submit name + description; enters a "Proposed" queue for
   batch review.
5. **Report a signal** — Lightweight, separate from relevance rating. Intended only for
   genuine abuse/spam, not for "I disagree with this" — keep the language and UI
   deliberately narrow so it doesn't become a de facto censorship tool. Reports queue for
   the same 2–3 week batch review.
6. **(Future) Admin on-demand query** — Not a Fall/Spring deliverable. Eventually: filter/
   export signals and drivers by category, driver, college, or date range, to support
   planning-cycle work (e.g., a working group pulling everything tagged "workforce" for a
   strategic-priority planning session).

## 4. Access Control

- Phase 1/2: Restricted to the Maricopa Google Workspace domain (faculty/staff only, by
  virtue of how Maricopa's Google orgs are structured — students are a separate external
  org and are out of scope for now; see Design Spec §4 for the reasoning).
- No SSO integration — not available/needed; Google Sign-In restricted to domain serves as
  the practical auth layer.
- Student/external access is an explicitly deferred future decision, not a Phase 1/2 gap to
  solve now.

## 5. Moderation & Review Workflow

- No pre-approval for signals — they post immediately.
- Batch review cadence: **every 2–3 weeks**, review (a) proposed drivers awaiting approval,
  and (b) any reported signals.
- Expected volume is low in Phase 1/2 given the faculty/staff-only scope, and given the
  precedent of the department's existing informal Google Space, which has stayed
  professional without formal moderation.
- Future: AI-assisted triage of reports, escalating only ambiguous/egregious cases to a
  human reviewer — not a Fall/Spring requirement, but worth designing the report data
  structure so it could feed such a system later.

## 6. Non-Functional Requirements

- **Accessibility:** Not a hard requirement for the Fall prototype, but should become one
  before this is adopted institutionally (WCAG 2.1 AA / Section 508).
- **Data privacy:** No sensitive personal data beyond name, Maricopa affiliation, and
  submitted content is collected. A short privacy notice at submission is good practice
  regardless.
- **Continuity:** Long-term goal is hosting on Maricopa's own infrastructure so the project
  survives beyond any one person's involvement — flagged as a known gap in Phase 1
  (GitHub Pages/personal-adjacent hosting is a stopgap, not the end state).

## 7. Seed Content Plan

- The department's existing informal Google Space (where signals have already been shared
  professionally and productively) is a ready source of starting content. Consider a one-time
  scrape/manual re-entry of the best existing items to seed the app with real, relevant
  signals before the first cohort arrives, rather than launching empty.

## 8. Deferred / Future Features

Explicitly out of scope for Fall/Spring — listed here so they're not forgotten, and so
placeholders can be built where useful:

- Functional relevance rating (currently a disabled UI placeholder)
- AI auto-clustering of signals into emerging themes (needs a real corpus first — first
  priority once the AI layer is built)
- AI-drafted "So what" interpretations / driver suggestions
- Trend detection over time (frequency/momentum of a topic)
- Admin-facing on-demand query/report tool
- Student/external-org access
- AI-assisted moderation triage

## 9. Build Notes (for Claude Code / implementation)

- Design the Phase 1 schema (whether Sheets or JSON) to map cleanly onto the Signal/Driver/
  Rating structure above, even though Rating won't be functional yet — this avoids a painful
  re-migration later.
- Keep the relevance-rating UI component built (visually) but disabled, rather than omitted
  entirely, so it's demoable in the PD pitch.
- Keep "report a signal" UI narrow and clearly distinct from any future rating UI, so the two
  don't get conceptually merged into "moderation via downvoting."
- If using GitHub Pages/JSON: isolate all data-access logic behind a small abstraction layer
  now, so swapping JSON files for a real database in Phase 2 doesn't require rewriting the
  front end.
