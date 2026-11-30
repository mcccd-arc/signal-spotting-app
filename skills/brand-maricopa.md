# Skill: Maricopa Community Colleges (district) brand

**When to use this skill:** any screen, page, email, embed, slide, or document for an area whose brand is the Maricopa Community Colleges district (`arc`, `foresight`), or anything that speaks for all ten colleges (ADR-006).

## What to know

The district brand is one shared identity for the District Office and all ten colleges, so anything built with it speaks for all of them. Values below come from Gordon's Maricopa Community Colleges design system (https://claude.ai/artifact/CZvdEHGr8M9hA4x72fF3n1), which follows the MCCCD Visual Identity guide. The official colors are **brand blue** (PANTONE 289 C) and **brand black** (PANTONE Black C at 90%). The six companion colors add variety but never replace the official two, and no design uses more than two companion colors.

Paste this block into the page's styles. It uses the same token names as every other brand skill.

```css
:root {
  --brand-primary: #0c2340;      /* MCCCD brand blue: buttons, links, headings on light backgrounds */
  --brand-dark: #0c2340;         /* MCCCD brand blue: header and band backgrounds */
  --brand-secondary: #00838c;    /* companion teal (accessible): secondary buttons, links, info text */
  --brand-accent: #f2c75c;       /* companion gold: highlights; text ONLY on --brand-dark */
  --brand-focus: #00b5e2;        /* companion sky: focus ring (with a dark outer ring), text on --brand-dark */
  --brand-success-fill: #74aa50; /* companion green: fills only, with --brand-ink text */
  --brand-warning-fill: #ed8b00; /* companion orange: fills only, with --brand-ink text */
  --brand-info-fill: #00b5e2;    /* companion sky: fills only, with --brand-ink text */
  --brand-ink: #2d2926;          /* MCCCD brand black: body text and text on the fills */
}
```

**Contrast:**

| Token | Hex | vs. white | vs. brand blue | Use |
|---|---|:-:|:-:|---|
| `--brand-primary` / `--brand-dark` | `#0c2340` | **15.79** | – | Text on light; dark backgrounds |
| `--brand-ink` | `#2d2926` | **14.42** | – | Body text; text on fills |
| `--brand-secondary` | `#00838c` | **4.54** | – | Text and buttons on light backgrounds (just passes; don't use smaller than 14 px) |
| `--brand-accent` | `#f2c75c` | 1.6 | **9.85** | Text on brand blue only; fills |
| `--brand-focus` / `--brand-info-fill` | `#00b5e2` | 2.41 | **6.55** | Focus ring with a brand-blue outer ring; text on brand blue; fills |
| `--brand-success-fill` | `#74aa50` | 2.8 | – | Fills with brand-black text (5.22) |
| `--brand-warning-fill` | `#ed8b00` | 2.5 | – | Fills with brand-black text (5.69) |

- **Text on white:** brand blue, brand black, or accessible teal only.
- **Text on brand blue:** white, gold, or sky.
- **Never:** gold, sky, green, or orange text on white or light gray. The companion colors were specified for print; on screen they're fills.
- **Focus ring:** sky outline with a brand-blue outer ring. Sky alone is only 2.41:1 on white, so the outer ring is required.
- **Fonts:** builds use the system stack, with Arial as the named fallback (`system-ui, "Open Sans", Arial, sans-serif`). Documents and slides use the district's typefaces when available: **Open Sans** for body, **Roboto Slab** for headings, **Montserrat** for display; Arial substitutes for Open Sans. **Cormorant Infant** is only for diplomas and certificates. The `embed` profile never loads web fonts (ADR-002).
- **Logos:** official files are in `D:\AI\work\Logos\maricopa-logos` (outside the repository); college logos are in the sibling folders. Use the MCCCD logo with the college logo whenever both apply. Never rotate, recolor, redraw, crop, or add effects to a logo, and don't make it the most dominant element. Custom logos for a division, department, program, or committee aren't allowed: set the unit name in Open Sans next to the logo, separated by a thin rule. Check whether ARC has an approved exception before adding a mark.
- **College-specific deliverables:** for work aimed at one college's leadership, that college's colors replace district blue and black. Gordon's college design systems cover each college; confirm before switching (ADR-006).

**Content rules from the district guide:**

- Use each college's full name on first reference ("Rio Salado College," "Chandler-Gilbert Community College"). Acronyms are for specialty items only.
- Include the EEO / non-discrimination statement on student, employee, and public-facing materials and websites.
- When tuition cost appears, add "\*Maricopa County Residents."
- No superlative or comparative claims ("the best program in Arizona").
- No emoji in official district communications. Email is a public record.
- Signage, advertising, and anything with legal exposure go to District Marketing and Communications before they ship.

## Checklist

- [ ] Colors come from the `--brand-*` tokens above, not new hex values; no more than two companion colors in one design.
- [ ] No companion color used as text on a light background.
- [ ] Every status shown with color also has text and an icon.
- [ ] Logos are official files, unaltered, with alt text; no custom unit logos.
- [ ] Full college names on first reference; EEO statement where required.
- [ ] Legal-exposure items flagged for District Marketing review.
