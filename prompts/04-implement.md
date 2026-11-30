# Prompt 4: Build or draft it

```
Read AGENTS.md, the SPEC or BRIEF, the TAD or OUTLINE, docs/TASKS.md (if
there is one), docs/ADRs/, the area's AREA.md, the profile's PROFILE.md,
and any skill the plan uses (including the area's brand skill).

Before you start, tell me in one or two sentences what you are about to
make, its area and profile, and which requirements or must-include items
it covers.

BUILD: Build the project in builds/[project-name]/ with the folder layout
from the profile. If the profile has a starter/ folder, copy it in as the
first task, then set its area values (for apps-script-webapp:
ORG_NAME in server/auth.js and the :root block in ui/Styles.html
from the area's brand skill). Work through docs/TASKS.md in order. After
each task, check it off and tell me exactly how to verify it (for Apps
Script: what to push, what to run in the editor, and what to look for in
the TEST web app). Do not add features that are not in the SPEC. Never put
a real secret, real personal data, or a real record in a tracked file.
When all tasks are done, fill in the test results table in docs/TASKS.md
with pass or fail for every requirement, go through the profile's
checklist, and list any checks I still need to do by hand (keyboard,
screen reader, signing in as a user without a role). Finish by updating
the build's README.md and docs/RUNBOOK.md, and tell me the first thing to
try.

DOCUMENT: Draft in builds/[project-name]/ as Markdown, with the file
layout from the profile, section by section in OUTLINE order. Put "DRAFT"
at the top of every file. Use the area's voice and the BRIEF's tone;
default to Context -> Instruction -> Application. Don't invent facts,
quotes, or numbers: mark gaps [SOURCE NEEDED]. If the BRIEF names a
template file, don't touch the original; work from a copy. After each
section or task, check it off and tell me what to look at. When the draft
is complete, run prompts/06-review.md on it, then tell me what's ready and
what still needs my input. Don't send, post, or publish anything.
```
