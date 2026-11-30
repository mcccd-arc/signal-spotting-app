# ADR-006: Use the area's brand, through shared token names with contrast rules already decided

- **Status:** Accepted. Replaces the STEM-only "Use Rio Salado brand tokens" decision (2026-10-17).
- **Date:** 2026-10-30
- **Applies to:** every project with a user interface, slides, or a designed document

## Context

Work in different areas speaks for different institutions. A STEM tool should look like Rio Salado College; an ARC page speaks for the Maricopa Community Colleges district. Every brand also has colors that fail contrast as text on white (Rio gold, most of the Maricopa companion colors), and those rules have to be worked out once, not in every project (ADR-001).

Code built from this template should not have to change when the brand changes. Only the color values should.

## Decision

- **The area picks the brand.** The Defaults table in `docs/areas/<area>/AREA.md` names a brand skill in `skills/` (for example, `skills/brand-rio-salado.md` or `skills/brand-maricopa.md`).
- **Every brand skill defines the same CSS custom properties**, so styles and starter code refer to roles, never to a brand's color names:

  | Token | Role | Allowed as text on |
  |---|---|---|
  | `--brand-primary` | Primary buttons, links, headings on light backgrounds | white and light surfaces |
  | `--brand-dark` | Header and band backgrounds, headings | white (as text); it is also the dark background |
  | `--brand-secondary` | Secondary buttons, info text | white and light surfaces |
  | `--brand-accent` | Accents and highlights | **`--brand-dark` only, never a light background** |
  | `--brand-focus` | Focus ring, borders, text on dark | `--brand-dark` only |
  | `--brand-success-fill`, `--brand-warning-fill`, `--brand-info-fill` | Status fills | never text; put `--brand-ink` on top |
  | `--brand-ink` | Body text and text on the fills | white and light surfaces, and the fills |

- **Each brand skill** gives the `:root` block, the contrast table behind it, fonts, logo rules, and anything the institution requires (content rules, approvals).
- **Fonts:** the system font stack in builds unless the brand skill says otherwise. The `embed` profile always uses system fonts (ADR-002). Documents and slides use the brand's fonts when they're available on the machine.
- **Logos:** use the approved logo file with alt text. Never redraw or recolor a logo in code. Logo files live in `D:\AI\work\Logos` (not in the repository).
- **Audience override:** a deliverable for one college's leadership may use that college's brand instead of the area's. Say so in the SPEC or BRIEF.
- **A new brand** is a new `skills/brand-<name>.md` with the same token names and a filled-in contrast table.

## Consequences

- New projects start on brand and contrast-safe in any area.
- Switching a project's brand means pasting a different `:root` block, nothing else.
- If an institution's style guide changes, update its brand skill. This ADR changes only if the token roles change.

## Requirements (EARS)

| ID | Requirement |
|---|---|
| B1 | The interface shall define colors as the `--brand-*` custom properties from the area's brand skill. |
| B2 | The interface shall not use `--brand-accent`, `--brand-focus`, or a `-fill` token as a text color on a light background. |
| B3 | The interface shall not use `--brand-primary` or `--brand-secondary` as a text color on `--brand-dark`, unless the brand skill's contrast table shows at least 4.5:1. |
| B4 | Where the brand skill names fonts, logos, or content rules, the deliverable shall follow them. |
