# ADR-009: Document projects start with a BRIEF, then an OUTLINE, then a draft, with a review at each step

- **Status:** Accepted
- **Date:** 2026-10-30
- **Applies to:** every project on the document track (profiles `workshop`, `report`, `plan`, `communication`)

## Context

Most of Gordon's work isn't software: workshops, reports, proposals, board updates, plans, SOPs, newsletters, and announcements. Asking an AI to "write the ARC newsletter" leaves it to guess the audience, the one message, the length, the tone, and what the reader should do next, the same way "make a lab scheduler" leaves it to guess the features. Writing those answers down first saves rewrites.

Software requirements (EARS, a TAD) are the wrong shape for a document. A document needs an audience, a purpose, key messages, and a structure.

## Decision

Document projects follow **BRIEF → OUTLINE → DRAFT**, stopping for Gordon's review after each.

1. **BRIEF** (`docs/BRIEF.md`): one page covering the area, profile, audience, purpose, what the reader should know or do afterward, key messages, must-include items (with IDs, such as M1 and M2, so the review can check them), format and length, delivery date and channel, data level, and what's out of scope. The AI interviews Gordon to write it (`prompts/01-interview.md`).
2. **OUTLINE** (`docs/OUTLINE.md`, started from `profiles/<profile>/OUTLINE.md`): the structure, section by section, with the point of each section, the must-include IDs it covers, and its sources. Anything that doesn't serve the BRIEF gets cut.
3. **DRAFT** (`builds/<project-name>/`): written section by section from the OUTLINE. Long pieces can use `docs/TASKS.md` to track sections.
4. **Review** (`prompts/06-review.md`): checks the draft against every must-include item, the profile checklist, ADR-001's document checks, and the area's voice.

Standing rules:

- **Drafts are drafts.** Every file is labeled DRAFT until Gordon approves it. The AI never sends, publishes, or posts anything.
- **Default structure: Context → Instruction → Application.** Set the stage and why it matters, say what to know or do, then connect it to the reader's next step, unless the profile or the area's reference examples call for something else.
- **Voice:** warm, professional, plain language first. Define a necessary technical term the first time it appears. Avoid buzzwords, passive voice, hedging, and vague institutional phrasing.
- **Source in Markdown, final in the area's format.** The working draft is Markdown in `builds/<project-name>/`, so git can show changes. The final file uses the area's default document format (`AREA.md`) unless the BRIEF says otherwise. It is produced from the approved draft and saved to the area's shared drive (ADR-007).
- **Templates are copied, never edited.** When an area names a template file (for example, the ARC newsletter template), work from a copy.
- **Follow past examples.** When the area's `reference/` folder holds earlier versions of a recurring deliverable, match their format, tone, and structure unless the BRIEF says to change it.
- **Flag governance.** Anything touching policy, compliance, FERPA, or district-level governance is raised for Gordon to decide, as the area's Governance flags describe.

## Consequences

- Short pieces (a two-paragraph email) can collapse BRIEF and OUTLINE into one short exchange, but the BRIEF's questions still get answered.
- Decisions about a document stay in files, so a document can be picked up next week, by another AI tool, or by a colleague.

## Requirements (EARS)

| ID | Requirement |
|---|---|
| DT1 | Each document project shall have a `docs/BRIEF.md` approved by Gordon before an outline is written. |
| DT2 | When the outline is written, each section shall name the BRIEF must-include items it covers. |
| DT3 | The AI shall label every draft as DRAFT until Gordon approves it. |
| DT4 | The AI shall not send, publish, or post a deliverable. |
| DT5 | Before a draft counts as done, it shall pass the profile checklist and ADR-001's document checks. |
| DT6 | If an area names a template file, then the AI shall work from a copy and leave the original unchanged. |
