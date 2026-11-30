# ADR-008: Every project names one primary area, and the area supplies its local details

- **Status:** Accepted
- **Date:** 2026-10-30
- **Applies to:** every project built from this template

## Context

This template started as the STEM Initiatives template, with Rio Salado details (sign-in organization, GitHub organization, brand, shared drive, audiences) written into the ADRs, profiles, and starter code. Gordon's work also covers the district AI Resource Center, the Innovation Think Tank, the Strategic Foresight Community of Practice, and his own work tools, and more areas will come. Copying the template for each area would mean keeping five copies of the same rules in step.

The rules (accessibility, data, profiles, handoff) are the same everywhere. What changes from area to area is a short list of values and some context: who the audiences are, who approves what, and what to watch for.

## Decision

- **One template, many areas.** Area-specific details live in `docs/areas/<key>/AREA.md`, one folder per area, all in the same template. `docs/areas/README.md` lists them.
- **Every project names one primary area** in its SPEC or BRIEF. It may list others under "Also involves" for context.
- **The primary area's Defaults table fills in the ADRs and profiles.** Where a template file says "the area's sign-in organization," "the area's GitHub home," "the area's brand," or "the area's shared drive," the value comes from that table.
- **Area values are decisions already made,** like profile defaults (ADR-003). The AI doesn't reopen them. A project that needs a different value records it in a project ADR (from ADR-100).
- **Unknown values are marked [CONFIRM].** The AI asks before relying on one, and Gordon updates the template's area file once he knows, so the next project starts with the answer.
- **Areas also carry context:** Gordon's role, audiences in order, stakeholders and approvals, recurring deliverables and their profiles, governance flags, related folders, and notes for the AI. Reference files go in `docs/areas/<key>/reference/`, following ADR-004.
- **Adding an area** means copying `docs/areas/_template/` and adding a row to the list (see `docs/areas/README.md`). No ADR, profile, or prompt changes.

## Consequences

**Positive:**

- One set of rules to maintain. A fix to an ADR helps every area.
- The AI gets the right audience, tone, approvals, and defaults without Gordon repeating them.
- New areas take minutes to add.

**Negative:**

- Projects created earlier keep their own copy of the area files. When an area changes in a way that matters, copy the updated `AREA.md` into active projects.
- A few values live in two places (an `AREA.md` and the code it configures, such as `ORG_NAME` in the Apps Script starter). The TAD records where.

## Requirements (EARS)

| ID | Requirement |
|---|---|
| AR1 | Each project shall name exactly one primary area in `docs/SPEC.md` or `docs/BRIEF.md`. |
| AR2 | When the primary area is named, the AI shall read `docs/areas/<key>/AREA.md` before asking further questions. |
| AR3 | Where a template file refers to an area value, the project shall use the value in the primary area's Defaults table, unless a project ADR says otherwise. |
| AR4 | If a needed area value is marked [CONFIRM], then the AI shall ask Gordon before relying on it. |
