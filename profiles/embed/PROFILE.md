# Profile: embed

**When to use it:** a one-screen tool that calculates, quizzes, checks, or explains, and needs to remember nothing. Examples: a lab safety self-check, a credit-for-prior-learning estimator, a pathway explorer for outreach events. It can be placed on a Canvas page, a college or district web page, or behind a QR code with an iframe or a link.

**Decided by:** ADR-002.

## Decisions already made

- The deliverable is `builds/<tool-name>/index.html`: one file with inline `<style>` and `<script>`. Use a short, lowercase, hyphenated folder name.
- No frameworks, libraries, CDNs, web fonts, or external images. Use system fonts (`font-family: system-ui, sans-serif`) and inline SVG or data URIs.
- No network requests, cookies, `localStorage`, analytics, or accounts.
- Hosted as a static file on GitHub Pages from the area's GitHub home (`skills/github-pages.md`) or another host the site's web team approves, or published as a Claude artifact for quick review (below). The same file works in all of them.
- Uses the `--brand-*` tokens from the area's brand skill (ADR-006), with system fonts.

## Publishing as a Claude artifact

The quickest way to share a draft embed with a few colleagues for review is to ask Claude to publish `builds/<tool-name>/index.html` as an artifact. It gets a private claude.ai link that you can choose to share.

- Publish with **no capabilities**. The embed rules above still apply, so it behaves exactly as it does on any other host.
- The file in `builds/` stays the source. To change the tool, edit the file and ask Claude to republish it to the same link.
- Record the artifact link in the TAD's hosting section.
- Viewers open it on claude.ai, so it isn't the final home for a student-facing tool. For that, use GitHub Pages or an approved host.
- If you find yourself wanting the tool to save data or know who is using it, that's the `apps-script-webapp` profile, not this one.

## What to know

- Start the file with `<!doctype html>`, `<html lang="en">`, a meaningful `<title>`, and `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Inside an iframe the page cannot assume its own height will grow. Keep the main view within about 600 px tall, or let it scroll inside the frame.
- Do not use `alert()`, `confirm()`, pop-up windows, or `window.top`. Show messages in the page.
- Announce feedback with a polite live region (`aria-live="polite"`).
- Document every function with JSDoc.

## Folder layout

```
builds/
  <tool-name>/
    index.html      <- HTML, CSS, and JavaScript in one file
```

## Run and test

Double-click `index.html` to open it in a browser. No server needed.

## Embed code to give the user

```html
<iframe
  src="https://<pages-url>/builds/<tool-name>/"
  title="<Short description of the tool>"
  width="100%" height="600" loading="lazy"
  style="border:0; max-width:800px;">
</iframe>
```

The `title` attribute is required for accessibility. Canvas and most site editors accept iframes in an HTML or embed block, but rules vary, so confirm with the platform's administrator. If a platform blocks iframes, link to the tool instead.

## Checklist before calling it done

- [ ] One file, opens and works with no internet connection.
- [ ] No requests to other domains (check the browser's Network tab).
- [ ] Works at 320 px wide and inside an iframe.
- [ ] Meets the ADR-001 checks and uses the area's `--brand-*` tokens (ADR-006).
- [ ] Contains no personal data or real records (ADR-004).
- [ ] Embed code above filled in with the real URL and title.
