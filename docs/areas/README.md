# Areas

An **area** is one part of Gordon's work: a department, a committee, a community of practice, or his own tools. Each area has its own people, sign-in organization, GitHub home, brand, and file storage. This folder keeps those details in one place, so the template itself can stay the same for every project (ADR-008).

## How the AI uses this folder

1. The SPEC (build projects) or BRIEF (document projects) names **one primary area**, using its key below.
2. The AI reads `docs/areas/<key>/AREA.md` right after that and uses its **Defaults** table wherever an ADR or profile says "the area's …" (sign-in organization, GitHub home, brand, shared drive, and so on).
3. It uses the area's audiences, stakeholders, and notes to shape questions, tone, and what to flag.
4. If a value says **[CONFIRM]**, the AI asks before relying on it.

The AI reads only the area(s) the project names. This repository is public, so it keeps only the `foresight` area. The other areas' files were removed because they hold internal details (ADR-004, D7). They remain in the Work Project Template if this project ever needs a second area.

## Current areas

| Key | Area | Sign-in organization | GitHub home | Brand | Files live in |
|---|---|---|---|---|---|
| [`foresight`](foresight/AREA.md) | Strategic Foresight Community of Practice (district) | MCCCD Workspace | `ExploreLearnMake` (private by default; this repo is public in `mcccd-arc`, ADR-100) | Maricopa district | CoP shared drive |

## A project that touches more than one area

Pick the area that **owns** the result, meaning whose people will use it and who would keep it running. That area's defaults apply. List any other areas under "Also involves" in the SPEC or BRIEF. The AI reads those area files for audiences and context only, not for defaults. If a default from the second area really has to win (for example, a STEM-built tool that must use the Maricopa brand for a district audience), record that in a project ADR numbered from ADR-100.

## Reference files for an area

Put files the AI should learn from in `docs/areas/<key>/reference/`: a past newsletter, a previous Governing Board update, a style sample, or a blank form the area always uses. Prefer Markdown copies, so the AI can read them and git can show changes. Don't add personal data, real records, or anything marked confidential (ADR-004). Describe a spreadsheet by its tabs and column headers, not its rows.

## Adding an area

1. Copy `_template/` to `docs/areas/<new-key>/` (short, lowercase, one word if possible).
2. Fill in `AREA.md`, especially the Defaults table. Mark anything you don't know yet as **[CONFIRM]**.
3. Add a row to the table above.
4. Add the key to the area list in `docs/SPEC.md` and `docs/BRIEF.md`.
5. If the area needs a brand that isn't in `skills/` yet, add `skills/brand-<name>.md` with the same token names as the existing brand skills (ADR-006).

Projects created earlier don't get the new area automatically. Copy the folder into a project if it needs it.
