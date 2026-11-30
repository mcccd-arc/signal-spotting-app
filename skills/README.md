# Skills

A skill is a short Markdown file that teaches the AI something about the environment Gordon works in: a brand's colors and rules, how Google Workspace limits shape a design, how deployment works. The AI reads a skill when the plan (TAD or OUTLINE) or the area's `AREA.md` says the project uses it.

Skills are different from profiles and areas. A profile (`profiles/`) says *what kind of project* this is and sets its defaults. An area (`docs/areas/`) says *whose work it is* and supplies local values. A skill is know-how that several profiles, areas, or projects share.

Write one when you notice yourself explaining the same detail to the AI twice. If it would help every project, add it to the template, not only to one project.

## Skills in this folder

| Skill | Used by |
|---|---|
| `brand-rio-salado.md` | Areas whose brand is Rio Salado College (`stem`, `itt`, `personal`), for every screen or designed document (ADR-006) |
| `brand-maricopa.md` | Areas whose brand is the Maricopa district (`arc`, `foresight`), for every screen or designed document (ADR-006) |
| `google-workspace.md` | `apps-script-webapp`: limits, triggers, email, calendars, shared drives |
| `clasp-deploy.md` | `apps-script-webapp`: setting up and running deployment |
| `github-pages.md` | `embed`: hosting from the area's GitHub home |

To add a brand, copy a brand skill, keep the same `--brand-*` token names, and recalculate the contrast table.

## Format

- **When to use this skill:** one sentence.
- **What to know:** the facts and constraints, as a short list.
- **Checklist:** what the AI must verify before calling the work done.

Never put passwords, API keys, tokens, or real personal data in a skill (ADR-004).
