# Profile: plan

**When to use it:** people follow it to get something done. Project plans, workflows, standard operating procedures (SOPs), charters for committees or Project Groups, event plans, onboarding guides, rebuild kits for a system.

**Decided by:** ADR-003 and ADR-009, with ADR-001, ADR-004, ADR-007, and ADR-008 applying in full.

## Decisions already made

- **Written for a handoff.** Someone with no context should be able to follow it. Spell out names of systems, drives, and forms; link every file; define every acronym on first use.
- **Every step has an owner (a role, not just a name), an input, an output, and a "done when."** Timelines give dates or durations. Dependencies are named.
- **Decision points are explicit.** Where the path branches, write it as "If [condition], go to step X; otherwise go to step Y" (text decision trees), so the plan works without a diagram. A diagram can be added, with a text equivalent (ADR-001).
- **SOPs carry a header block:** status (draft / approved / retired), version, owner, last reviewed, next review date, escalation contact, related SOPs, and "internal use only" when the data level is internal.
- **Charters** follow the area's charter template when there is one (for example, ARC's nine-section Project Group charter in `docs/areas/arc/reference/`).
- **Exceptions and edge cases** get their own section: what goes wrong, and what to do then.
- **Formats:** draft in Markdown; final in the area's default format, saved to the area's shared drive or knowledge base.

## Folder layout

```
builds/
  <plan-name>/
    plan.md        <- the plan, SOP, or charter
    final/         <- exported file once approved
```

## Produce it

1. Write the OUTLINE (prompt 02): phases or steps, owners, decision points, and exceptions.
2. Draft (prompt 04).
3. Review (prompt 06), including a "walk-through" pass: follow every step as if new to it, and every branch of every decision point.
4. Once Gordon approves, export and save to the area's shared drive or knowledge base.

## Checklist before calling it done

- [ ] Every BRIEF must-include item is present, and the OUTLINE shows where.
- [ ] Every step has an owner role, an input, an output, and a "done when."
- [ ] Every decision point lists all its branches, and each branch leads somewhere.
- [ ] Dates, durations, and dependencies are consistent (nothing depends on a later step).
- [ ] Acronyms are defined; systems, drives, and forms are named and linked.
- [ ] Exceptions and escalation are covered.
- [ ] SOPs have the header block; internal data levels are marked "internal use only."
- [ ] Diagrams have a text equivalent; the document passes ADR-001's checks.
- [ ] Labeled DRAFT until Gordon approves it (ADR-009).
