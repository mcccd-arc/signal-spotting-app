# ADR-001: Accessibility is a baseline requirement (WCAG 2.2 AA)

- **Status:** Accepted
- **Date:** 2026-10-30 (universal version; first written 2026-10-17 for STEM Initiatives, adapted from the *Build It in the Room* kit, 2026-10-07)
- **Applies to:** every project built from this template, in every area: interfaces, documents, slides, spreadsheets, email, and media
- **Context tags:** accessibility, WCAG, Section 508, ARIA, ADA Title II

> **Not legal advice.** This ADR records a working commitment and its basis. Questions about how ADA Title II applies to a college or the district, and its exact compliance date, go to that institution's accessibility or compliance office.

## Context

Tools and documents made quickly with AI are an easy way for inaccessible content to reach students, staff, and the public. Deciding the accessibility target before the work starts costs far less than fixing it afterward.

The Maricopa Community Colleges are public colleges. The U.S. Department of Justice's ADA Title II rule on web content and mobile apps (published April 24, 2024) sets **WCAG 2.1 Level AA** as the technical standard for public colleges, including content produced by contractors and vendors. An interim final rule in April 2026 extended the compliance dates by one year. The rule allows exceeding WCAG 2.1 AA, and its limited exceptions (archived content, some pre-existing documents) do not cover new tools and documents like the ones made here.

Internal tools and documents are covered too. Staff, faculty, committee members, and student workers who use assistive technology need to use them.

## Decision

Accessibility is a **baseline requirement**, not a feature or a final polish step, in every area.

- **Target: WCAG 2.2 Level AA.** **Floor: WCAG 2.1 Level AA**, the Title II standard.
- **Semantic structure first.** In code, use native HTML elements (`button`, `label`, `fieldset`, `table`, headings) before ARIA, and the WAI-ARIA Authoring Practices only to fill gaps. In documents, use real heading styles, lists, and table headers instead of formatting that only looks like them.
- **Brand colors follow ADR-006.** Each brand skill has its contrast rules already worked out.
- The AI reads this ADR before writing code or content and applies it by default.

## Requirements (EARS)

| ID | Requirement |
|---|---|
| A1 | Every interface and document made from this template shall conform to WCAG 2.2 Level AA, with WCAG 2.1 Level AA as the minimum. |
| A2 | When a SPEC or BRIEF is written, it shall include accessibility acceptance criteria. |
| A3 | Interactive components shall use semantic HTML first and WAI-ARIA authoring practices only where native elements fall short. |
| A4 | When an interface shows feedback, a status, or an error, it shall announce it to assistive technology and shall not rely on color alone. |
| A5 | If a deliverable cannot meet a criterion, then the builder shall record the criterion, the reason, and the accessible alternative in the TAD or OUTLINE. Silent non-conformance is not allowed. |

## Consequences

**Interfaces** must pass these checks before they count as done:

- Every interactive element works with a keyboard alone, in a logical order, with a visible focus indicator that isn't hidden.
- Text contrast is at least 4.5:1 (3:1 for large text, meaningful graphics, and control borders).
- Click and tap targets are at least 24 by 24 CSS pixels.
- Images have alt text; decorative images are hidden from assistive technology.
- Form controls have visible, programmatically associated labels. Errors are linked to their field and announced.
- Content reflows at 320 CSS pixels wide without horizontal scrolling and works at 200% zoom.
- Motion and timers can be paused, stopped, or extended.
- The page has a `lang` attribute, a meaningful `<title>`, and headings in order.
- Status is never shown by color alone: badges pair a color with an icon and text.

**Documents, slides, spreadsheets, and email** must pass these:

- Real heading styles in order (one title, then H1 → H2 → H3, never skipping a level). Every slide has a unique title.
- Meaningful images and charts have alt text; decorative ones are marked decorative. Charts don't rely on color alone and have their data available as a table or text.
- Link text says where it goes ("Register for the workshop"), never "click here" or a bare URL.
- Tables have a header row, no merged or blank cells used for layout, and a caption or a lead-in sentence.
- Text meets the same contrast ratios as interfaces, including text on images and colored fills.
- Reading order is logical (check the slide reading order and the PDF tags).
- Exported PDFs are tagged, with the title and language set.
- Email has a plain-text version or reads well without images, and uses real headings and descriptive links.
- Video has captions; audio has a transcript.

**How we check:** for interfaces, a keyboard-only pass, an automated scan (WAVE, axe, or the college's scanner), and a screen reader spot check (NVDA, VoiceOver, or Narrator). For documents, the Microsoft Office or Google accessibility checker, plus a manual pass on reading order, alt text, and link text. Automated tools catch only a portion of issues, so the manual checks are required.

**Costs:** a few extra minutes per deliverable for manual testing.

## Sources

- U.S. DOJ, "Fact Sheet: New Rule on the Accessibility of Web Content and Mobile Apps Provided by State and Local Governments," https://www.ada.gov/resources/2024-03-08-web-rule/
- W3C, Web Content Accessibility Guidelines (WCAG) 2.2, https://www.w3.org/TR/WCAG22/
- W3C, ARIA Authoring Practices Guide, https://www.w3.org/WAI/ARIA/apg/
