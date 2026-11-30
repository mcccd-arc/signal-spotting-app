# Profile: workshop

**When to use it:** people will attend it, live or recorded. Trainings for faculty, staff, or students; AI literacy sessions; foresight sessions; conference talks; webinars.

**Decided by:** ADR-003 and ADR-009, with ADR-001 (accessibility), ADR-006 (brand), and ADR-008 (area) applying in full.

## Decisions already made

- **Two types.** **Hands-on** is the default: attendees follow along step by step and leave having done the thing. **Discussion** sessions (facilitated conversations, foresight exercises, panels) are structured around prompts and activities instead. The BRIEF names the type; if it isn't clear, the AI asks before outlining.
- **Learning goals come first,** written with Fink's Taxonomy of Significant Learning in mind (foundational knowledge, application, integration, human dimension, caring, learning how to learn). Each goal points to a BRIEF must-include item.
- **Every segment follows Context → Instruction → Application** (ADR-009): why it matters, what to know or do, then the attendees try it or connect it to their own work.
- **Separate facilitator and participant materials.** The facilitator guide has timing, talking points, setup, and what to do when something goes wrong. Participant materials are what attendees keep: steps, links, and a "try it later" section.
- **Timing adds up.** The run of show lists every segment with minutes, and the total matches the session length with a buffer of at least 10%.
- **Slides are optional** and support the talk; they aren't the handout. When there are slides, every slide has a unique title, and anything said only on a slide is also in the participant materials.
- **Brand:** the area's brand (or a host college's brand, if the BRIEF says so) on slides and handouts. Logo files come from `D:\AI\work\Logos`.
- **Formats:** draft in Markdown; final files in the area's default formats (usually .docx for guides and handouts, .pptx for slides).

## Folder layout

```
builds/
  <workshop-name>/
    facilitator-guide.md     <- run of show, timing, talking points, setup, contingencies
    participant-handout.md   <- steps, links, practice, "try it later"
    slides.md                <- optional: one heading per slide, with speaker notes
    final/                   <- exported .docx / .pptx / .pdf once approved
```

## Produce it

1. Write the OUTLINE (prompt 02): goals, run of show, segments, materials.
2. Draft the facilitator guide first, then the handout, then slides (prompt 04).
3. Review (prompt 06), including a timed dry read of the run of show.
4. Once Gordon approves, export to the final formats, run the Office or Google accessibility checker, and save to the area's shared drive.

## Checklist before calling it done

- [ ] Every BRIEF must-include item and learning goal is covered, and the OUTLINE shows where.
- [ ] Hands-on: every step can be followed by someone new to the tool, with the exact menu names and links. Discussion: every activity has a prompt, a time, and a way to collect what people say.
- [ ] Run-of-show times add up to the session length with a buffer.
- [ ] Facilitator guide and participant materials are separate files.
- [ ] Slides (if any): unique titles, readable reading order, alt text, no meaning in color alone, at least 18 pt text.
- [ ] Handouts pass ADR-001's document checks; links have descriptive text.
- [ ] Recorded sessions: captions planned.
- [ ] Brand follows the area's brand skill (ADR-006).
- [ ] Everything is labeled DRAFT until Gordon approves it (ADR-009).
