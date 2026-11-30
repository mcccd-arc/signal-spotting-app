# Prompt 6: Review a document draft

Use this on the document track when a draft is complete, or whenever you want a second look. It works best in a fresh session, or with a different AI tool from the one that wrote the draft, so the draft isn't grading itself.

```
Read AGENTS.md, docs/BRIEF.md, docs/OUTLINE.md, the area's AREA.md, the
area's brand skill, ADR-001, ADR-009, and the profile's PROFILE.md. Then
read the draft in builds/[project-name]/.

Review the draft. Don't rewrite it. Report:

1. Must-include items: a table of every BRIEF item (M1, M2, ...) with
   Present / Partly / Missing and where it appears.
2. Purpose and audience: does the opening carry the one most important
   message? Would the primary audience (from the BRIEF) understand every
   term? Is the call to action or ask clear, with a deadline?
3. Profile checklist: each item from the profile's "Checklist before
   calling it done" with pass or fail.
4. Accessibility (ADR-001 document checks): headings, alt text, link
   text, tables, color, reading order, slide titles.
5. Accuracy: every claim, number, and quote with no source; any
   [SOURCE NEEDED] markers left.
6. Voice: places that are passive, jargon-heavy, hedging, or vague
   (quote them and suggest a plainer version).
7. Governance: anything touching policy, compliance, FERPA, or the
   area's governance flags that I should decide on.
8. The three changes that would most improve it.

Then stop. I'll decide what to change.
```
