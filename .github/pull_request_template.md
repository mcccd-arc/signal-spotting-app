## What this changes

[One or two sentences.]

**Requirements covered:** [R1, R2 / KEY-3]
**Tasks completed:** [T4, T5]

## How to check it

[Steps a reviewer can follow, such as what to click in the TEST web app.]

## Checklist

- [ ] Changes match `docs/SPEC.md` (build) or `docs/BRIEF.md` (document); nothing outside it was added.
- [ ] Area values (sign-in organization, brand tokens, shared drive) match `docs/areas/<area>/AREA.md` (ADR-008).
- [ ] `docs/` updated if a requirement, decision, or data field changed (new ADR if a decision changed).
- [ ] Keyboard pass done on any changed screen (ADR-001).
- [ ] No secrets, real personal data, or real records in the diff (ADR-004).
- [ ] Server functions that read or change data call `requireRole_()` (ADR-005, apps-script-webapp only).
- [ ] Tested on TEST before merging to `main` (apps-script-webapp only).
- [ ] Document projects: drafts still labeled DRAFT unless Gordon approved them (ADR-009).
- [ ] `docs/RUNBOOK.md` updated if deployment, triggers, settings, or secrets changed (ADR-007).
