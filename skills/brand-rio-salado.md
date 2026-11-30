# Skill: Rio Salado College brand

**When to use this skill:** any screen, page, email, embed, slide, or document for an area whose brand is Rio Salado College (`stem`, `itt`, `personal`), or for a deliverable aimed at Rio Salado leadership (ADR-006).

## What to know

Paste this block into the page's styles. The `apps-script-webapp` starter already uses these values in `ui/Styles.html`. Every brand skill defines the same token names, so switching brands means swapping this block only.

```css
:root {
  --brand-primary: #236192;      /* Rio primary blue: buttons, links, headings on light backgrounds */
  --brand-dark: #13294B;         /* Rio navy: header background, headings */
  --brand-secondary: #00778B;    /* Rio teal: secondary buttons, info text on light backgrounds */
  --brand-accent: #FFC600;       /* Rio gold: accents; text ONLY on --brand-dark */
  --brand-focus: #4B9CD3;        /* Rio light blue: focus ring, borders, text on --brand-dark */
  --brand-success-fill: #6CC24A; /* Rio green: fills only, with --brand-ink text */
  --brand-warning-fill: #F87C56; /* Rio coral: fills only, with --brand-ink text */
  --brand-info-fill: #4B9CD3;    /* Rio light blue: fills only, with --brand-ink text */
  --brand-ink: #13294B;          /* Rio navy: body text and text on the fills */
}
```

**Contrast** (calculated against white and against Rio navy `#13294B`):

| Token | Hex | vs. white | vs. navy | Use |
|---|---|:-:|:-:|---|
| `--brand-primary` | `#236192` | **6.57** | 2.21 | Text and buttons on light backgrounds |
| `--brand-dark` / `--brand-ink` | `#13294B` | **14.52** | – | Text on light; dark backgrounds |
| `--brand-secondary` | `#00778B` | **5.23** | 2.77 | Text and buttons on light backgrounds |
| `--brand-accent` | `#FFC600` | 1.58 | **9.22** | Text on navy only; fills |
| `--brand-focus` / `--brand-info-fill` | `#4B9CD3` | 3.00 (UI and large text) | **4.84** | Focus ring, borders, text on navy; fills |
| `--brand-success-fill` | `#6CC24A` | 2.22 | **6.54** | Fills with navy text |
| `--brand-warning-fill` | `#F87C56` | 2.62 | **5.54** | Fills with navy text |

- **Text on white:** navy, primary, or teal only.
- **Text on navy:** white, gold, light blue, coral, or green.
- **Never:** gold, coral, or green text on white or light gray; primary or teal text on navy. **Rio gold is never a text color on a light background.**
- **Status badges:** colored fill, navy text, and an icon or symbol, so meaning never depends on color.
- **Focus ring:** light blue outline with a navy outer ring, so it shows on both light and navy backgrounds.
- **Fonts:** `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` in builds unless the style guide requires a specific font.
- **Documents and slides:** navy or primary blue for headings, gold only as an accent bar or on navy fills. The Rio Salado College design system (https://claude.ai/artifact/DmaQtG2dVEBvoJEd453sJh) has the full brand book.
- **Logos:** the approved Rio Salado or STEM logo files are in `D:\AI\work\Logos\rio-salado-logos` (outside the repository). Use alt text such as "Rio Salado College" or "Rio Salado College STEM Initiatives." Don't redraw logos in code or SVG. The `embed` profile can't load outside images, so embeds show the name as text.
- **Rio Salado is one of the Maricopa Community Colleges.** District-wide rules (full college name on first reference, EEO statement on public-facing materials) in `skills/brand-maricopa.md` apply here too.
- These values come from department notes and should be checked against the current Rio Salado style guide. If they change, update this skill (ADR-006 changes only if the token roles change).

## Checklist

- [ ] Colors come from the `--brand-*` tokens above, not new hex values.
- [ ] No gold, coral, or green text on a light background.
- [ ] Every status shown with color also has text and an icon.
- [ ] Logo, if used, is the approved file with alt text.
