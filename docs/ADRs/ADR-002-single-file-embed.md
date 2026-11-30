# ADR-002: The embed profile is a single file that works on almost any page

- **Status:** Accepted. Scoped to the `embed` profile by ADR-003.
- **Date:** 2026-10-30 (universal version; first written 2026-10-17 for STEM Initiatives, adapted from the *Build It in the Room* kit, 2026-10-07)
- **Applies to:** projects using the `embed` profile

## Context

Many of the tools Gordon's areas need are small: a lab safety self-check, a credit-for-prior-learning estimator, a pathway explorer for an outreach event, a practice quiz for a course, an AI-use decision helper for a guidance page. They need no server, no login, and no stored data. Every open technical question (which framework, which server, where data goes) costs time and adds risk.

These tools need to live where students and the public already are: a Canvas course page, the college website, a department or committee page, ai.maricopa.edu, a QR code at an event. Nearly all of those can show a web page inside an `<iframe>`, or link to one.

## Decision

An `embed` project is a **single, self-contained HTML file**.

- **One file.** HTML, CSS, and JavaScript live in `builds/<tool-name>/index.html`. No other files are required to run it.
- **No dependencies.** No frameworks, libraries, CDNs, web fonts, or external images. Use system fonts and inline SVG or data URIs.
- **No build step.** Opening the file in a browser runs it.
- **No server and no data.** No network requests, cookies, `localStorage`, analytics, or accounts. Nothing typed into the tool leaves the page.
- **Embed-friendly.** Works inside an `<iframe>` with no pop-ups and no dependence on the parent page. Responsive from 320 px wide.
- **Hosted as a static file.** See `skills/github-pages.md` for hosting from the area's GitHub home, and check with the web team for the site before placing a tool on a public college or district page.
- **Accessible and on brand.** Meets ADR-001 and uses the `--brand-*` tokens from the area's brand skill (ADR-006).

## Consequences

**Positive:**

- The TAD's platform questions are already answered, so planning takes minutes.
- Works on nearly any page that accepts an iframe or a link, and offline when opened as a file.
- No personal data means no FERPA or privacy review (ADR-004).
- Easy to review: one file, readable top to bottom.

**Negative:**

- No saved progress, logins, or shared results. Tools that need those use another profile, such as `apps-script-webapp`.
- Some platforms block iframes from outside domains. In that case, link to the tool instead.

## Requirements (EARS)

| ID | Requirement |
|---|---|
| E1 | Each embed shall consist of a single `index.html` file in its own folder under `builds/`. |
| E2 | The embed shall run by opening the file in a current browser, without a server or build step. |
| E3 | The embed shall not load any resource from another domain. |
| E4 | The embed shall not store or transmit user input. |
| E5 | While displayed inside an iframe 320 px or wider, the embed shall remain fully usable. |
