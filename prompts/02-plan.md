# Prompt 2: Plan it

```
Read docs/SPEC.md or docs/BRIEF.md (whichever this project uses), the
area's docs/areas/<area>/AREA.md, every file in docs/ADRs/, and the
PROFILE.md for the profile named there.

BUILD: Copy profiles/<profile>/TAD.md over docs/TAD.md, then fill in every
section. Read any skill in skills/ the TAD relies on, including the area's
brand skill (for example, skills/google-workspace.md for triggers and
email, or skills/github-pages.md for hosting an embed). Every component
must trace to at least one requirement. Anything that doesn't trace to a
requirement gets cut. Use the area's values (sign-in organization, GitHub home,
shared drive, brand) wherever the TAD asks for them.

DOCUMENT: Copy profiles/<profile>/OUTLINE.md over docs/OUTLINE.md, then
fill in every section. If the BRIEF names a past example or template, read
it and match its structure unless the BRIEF says otherwise. Every section
must serve the BRIEF and name the must-include items (M1, M2, ...) it
covers, plus its sources. Anything that doesn't serve the BRIEF gets cut.
Every must-include item must appear in at least one section.

Either way: follow the profile's decisions, the template ADRs, and the
area's defaults unless I tell you otherwise. If something has to differ,
say so and draft a new ADR (numbered from ADR-100) instead of changing it
quietly.

Stop and wait for my review when done.
```
