# Prompt 3: Break it into tasks

Required for builds. Optional for documents: skip it for a short piece (an email, a one-page update) and go straight to prompt 4. Use it for long documents, such as a full workshop kit or a multi-section report.

```
Read docs/SPEC.md and docs/TAD.md (build) or docs/BRIEF.md and
docs/OUTLINE.md (document), and the profile's PROFILE.md.

Write docs/TASKS.md as an ordered checklist. Each task:
- is small enough that I can check it by hand in a few minutes
- lists the requirement IDs (build) or must-include IDs and OUTLINE
  sections (document) it covers
- lists the tasks it depends on

BUILD: For a large project, group tasks into phases that each end with
something usable (for example, Phase 0 Foundation, Phase 1 the first
module). Only P0 requirements go in the first release; list P1 and P2
work in later phases. Start with a setup task that gets an empty project
running, as the profile's "Run and deploy" section describes (for
apps-script-webapp, that includes copying the starter, setting
ORG_NAME and the brand tokens from the area, running setupDatabase
on TEST, and a first deploy). End with an accessibility task (ADR-001), a
task to go through the profile's "Checklist before calling it done", a
task to fill in docs/RUNBOOK.md if the project will be deployed, and a
task to test every requirement.

DOCUMENT: One task per OUTLINE section or per file (for a workshop:
facilitator guide, handout, slides). End with a review task (prompt 06),
an accessibility check of the exported files (ADR-001), and a task to
save the approved final file to the area's shared drive.

Stop and wait for my review when done.
```
