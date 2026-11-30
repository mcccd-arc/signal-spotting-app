# Skill: Hosting embeds with GitHub Pages

**When to use this skill:** the TAD says an `embed` will be hosted on GitHub Pages.

## What to know

- Turn on Pages in the repository: **Settings → Pages → Deploy from a branch**, branch `main`, folder `/ (root)`. Each embed is then at `<pages-url>/builds/<tool-name>/`.
- **Visibility depends on the area's GitHub home** (`docs/areas/<area>/AREA.md`, ADR-007):
  - **Organization in the Maricopa GitHub Enterprise** (for example, `rsc-stem`, internal repositories): Pages for an internal or private repository may be restricted so only signed-in enterprise members can see the site. Check the **Settings → Pages** screen: it shows whether the site is public or private.
  - **Personal account** (`ExploreLearnMake`, private repositories): on a free personal account, Pages works only from a **public** repository, and a Pages site from a paid plan is still public to anyone with the link. Either way, treat the site as public and follow ADR-004 (D7): the repository may hold only public-level content.
  - A student-facing or district-wide tool needs a public site.
- If a tool must be public and the org's Pages are private, options are: (a) ask the site's web team to host the single `index.html` on an approved college or district site, or (b) create a separate **public** repository for public embeds only, after confirming it holds nothing internal (ADR-004). Record the choice in the TAD.
- Before placing a tool on a college web page or in Canvas, confirm with the web team or LMS administrator that iframes from the host are allowed.
- The embed's `<iframe>` needs a `title` attribute (ADR-001). The embed code is in `profiles/embed/PROFILE.md`.

## Checklist

- [ ] Pages is on and the site's visibility matches the audience in the SPEC.
- [ ] The repository holds nothing internal if the site is public.
- [ ] The final URL and the page where it's embedded are recorded in the TAD.
