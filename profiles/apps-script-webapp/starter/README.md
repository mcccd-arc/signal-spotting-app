# [App name]

> Starter README for an `apps-script-webapp` build. Prompt 04 fills this in from the TAD. Not pushed to Apps Script.

[One sentence: what the app does and who uses it.]

- **SPEC, TAD, TASKS:** `docs/` at the root of this repository
- **Runbook (deploy, roll back, hand off):** `docs/RUNBOOK.md`

## Files

| File | What it does |
|---|---|
| `appsscript.json` | Manifest: time zone, scopes, web app access |
| `server/Code.js` | Serves the page |
| `server/auth.js` | Sign-in and role checks |
| `server/db.js` | All spreadsheet reads and writes |
| `server/schema.js` | Tables and columns |
| `server/setup.js` | `setupDatabase()`: creates tabs and the first Admin |
| `server/checks.js` | `runSmokeChecks()`: run after each deploy |
| `server/api.js` | Functions the page can call |
| `ui/` | The page, styles, and browser code |

## Work on it locally

```bash
cp .clasp.json.example .clasp.json   # then paste the TEST script ID
clasp push                           # update the TEST script
clasp open-script                    # run setupDatabase or runSmokeChecks from the editor
```

Open the TEST web app URL to try changes. Merge to `main` to go live (GitHub Actions deploys it).

If anyone edits code in the Apps Script editor, run `clasp pull` and commit the change the same day (ADR-007).
