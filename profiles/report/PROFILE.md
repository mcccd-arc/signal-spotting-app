# Profile: report

**When to use it:** people read it to understand something or make a decision. Reports, proposals, white papers, Governing Board updates, grant concepts and narratives, environmental scans, guidance pages for a website.

**Decided by:** ADR-003 and ADR-009, with ADR-001, ADR-004, ADR-006, and ADR-008 applying in full.

## Decisions already made

- **Summary up front.** The first section (an executive summary, or the opening paragraph of a web page) says the main point, the ask or recommendation, and why it matters, in under 200 words. A busy reader can stop there.
- **The ask is explicit.** If the report asks for a decision, money, or action, it says exactly what, from whom, and by when, in the summary and again at the end.
- **Follow the established format.** For a recurring report (a Governing Board update, a grant report), the OUTLINE mirrors the most recent example in `docs/areas/<area>/reference/` or the funder's required format. If there's no example, the AI asks for one before outlining.
- **Claims are sourced.** Every number, quote, and factual claim has a source in the OUTLINE's Sources column and a citation in the draft. Nothing is invented; a gap is marked **[SOURCE NEEDED]**.
- **Plain language first.** Define a necessary technical term the first time it appears. Use the area's audience notes to set how much background to give.
- **Charts and tables are accessible:** a title that states the finding, alt text, data available as a table, and no meaning carried by color alone (ADR-001).
- **Web pages** (for example, on ai.maricopa.edu) follow the same rules, plus scannable headings and descriptive link text. Draft in Markdown; Gordon pastes the approved text into the site.
- **Formats:** draft in Markdown; final in the area's default format (usually .docx, exported to a tagged PDF when shared outside the area).

## Folder layout

```
builds/
  <report-name>/
    draft.md            <- the report, section by section
    figures/            <- chart data (invented or public only) and exported images with alt text noted
    final/              <- exported .docx / .pdf once approved
```

## Produce it

1. Write the OUTLINE (prompt 02): the sections, their points, and the sources for each.
2. Draft section by section (prompt 04). Long reports track sections in `docs/TASKS.md`.
3. Review (prompt 06): every claim checked against its source, every must-include item present.
4. Once Gordon approves, export to the final format, run the accessibility checker, and save to the area's shared drive.

## Checklist before calling it done

- [ ] The summary states the main point and the ask in under 200 words.
- [ ] Every BRIEF must-include item is present, and the OUTLINE shows where.
- [ ] Every claim and number has a source; no **[SOURCE NEEDED]** markers remain.
- [ ] A recurring report matches the format of its reference example, or the BRIEF records why not.
- [ ] Headings are real styles, in order; tables have header rows; charts have alt text and a data table.
- [ ] Policy, compliance, FERPA, or governance issues are flagged for Gordon, not decided (the area's Governance flags).
- [ ] Brand follows the area's brand skill, including any required statements (ADR-006).
- [ ] Labeled DRAFT until Gordon approves it (ADR-009).
