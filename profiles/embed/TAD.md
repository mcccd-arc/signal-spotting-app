# TAD: [Tool name]

> Technical architecture document for the **embed** profile. Template. Replace everything in [brackets].

## Users and purpose

[Summarize from SPEC.md in two or three sentences.]

## Platform and hosting

Profile: **embed**. Decided by ADR-002 unless this section says otherwise.

- **Format:** one self-contained file, `builds/[tool-name]/index.html`. No dependencies, server, or build step.
- **Hosted at:** [GitHub Pages from this repository (`skills/github-pages.md`) / another approved static host / a Claude artifact for review only (link: ...)]
- **Area:** [from SPEC.md] · **Repository:** [the area's GitHub home]/[repo-name]
- **Embedded on:** [the page where the iframe or link will go, e.g., a Canvas page, a department page, ai.maricopa.edu, a QR code at an event]
- **Who approved this location:** [web team or LMS contact, or "internal review only"]
- **Frame size:** [default: 100% wide, 600 px tall]

## Components

| Component | Responsibility | Requirements covered |
|---|---|---|
| [e.g., Question data] | [Holds the questions and answers] | [R1] |
| [e.g., Display] | [Shows one item at a time] | [R1, R3] |
| [e.g., Feedback] | [Explains the answer] | [R2] |

## Data

- **Stores:** nothing (ADR-002). [Change only by moving to another profile.]
- **Content lives in:** [e.g., a JavaScript array at the top of the file, so it's easy to edit]

## Constraints

- Accessibility: ADR-001 (WCAG 2.2 AA). [List the criteria most relevant to this tool.]
- Embed: ADR-002 (single file, works in an iframe from 320 px wide).
- Brand: ADR-006, `--brand-*` tokens from `skills/brand-[name].md` (the area's brand).
- Data level: Public (ADR-004).
- [No login required]

## Out of scope

- [Carry over from SPEC.md]

## Open questions

- [Anything still undecided]
