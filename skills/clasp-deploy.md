# Skill: Deploying Apps Script with clasp and GitHub Actions

**When to use this skill:** setting up, running, or fixing deployment for an `apps-script-webapp` project.

## What to know

- The repository is the source of truth (ADR-007). `.github/workflows/apps-script-deploy.yml` pushes code with clasp 3:
  - push to `dev` → the **TEST** script (GitHub environment `development`)
  - push to `main` → the **LIVE** script, then updates the live web app deployment in place, so its URL never changes (GitHub environment `production`)
- The workflow does nothing until the repository variable `APPS_SCRIPT_DIR` is set.
- clasp 3 command names: `clasp push`, `clasp pull`, `clasp create-deployment` (alias `deploy`), `clasp update-deployment <id>` (alias `redeploy`; it makes a new version automatically), `clasp list-deployments`, `clasp open-script`.
- `.clasp.json` (the script ID) is **not committed**. Each developer copies `.clasp.json.example` and points it at the TEST script. The workflow writes its own from the `SCRIPT_ID` variable.
- **The credential is a person's Google login.** `CLASPRC_JSON` holds the refresh token from `clasp login`, so anyone who can change the workflow could act as that account in Apps Script. That is why only org owners may edit `.github/workflows/` and `main` is protected (ADR-007). If the token is revoked, or the person leaves, deploys fail until someone runs `clasp login` again and replaces the secret.
- Never paste `.clasprc.json` contents into a chat, issue, commit, or file. Paste it only into GitHub's secret form.

## One-time setup for a project

1. **Turn on the Apps Script API** for the deploying account: open script.google.com/home/usersettings and switch **Google Apps Script API** on.
2. **Create the spreadsheets** for TEST and LIVE on the area's shared drive (`docs/areas/<area>/AREA.md`).
3. **Create two Apps Script projects,** `[App] – TEST` and `[App] – LIVE`, ideally in the same shared drive folder. In each, open **Project Settings → Script Properties** and add `DB_SPREADSHEET_ID` with that environment's spreadsheet ID.
4. **Install clasp and sign in** on your computer:
   ```bash
   npm install --global @google/clasp@3
   clasp login
   ```
5. **First push to TEST.** In `builds/<app-name>/`, copy `.clasp.json.example` to `.clasp.json`, paste the TEST script ID, then `clasp push`. Open the editor (`clasp open-script`), run `setupDatabase`, approve the permissions, then run `runSmokeChecks`.
6. **Create the web app deployments.** In each project: **Deploy → New deployment → Web app**, *Execute as: Me*, *Who has access:* the area's Apps Script access setting (for example, *Anyone within Maricopa County Community College District*). Copy the LIVE deployment ID (from **Deploy → Manage deployments**, or `clasp list-deployments`).
7. **Set up GitHub** (repo **Settings**):
   - **Secrets and variables → Actions → Variables:** `APPS_SCRIPT_DIR` = `builds/<app-name>`
   - **Environments → New environment `development`:** secret `CLASPRC_JSON` (the full contents of `~/.clasprc.json` from step 4); variable `SCRIPT_ID` = TEST script ID
   - **Environments → New environment `production`:** the same secret; variable `SCRIPT_ID` = LIVE script ID; variable `DEPLOYMENT_ID` = LIVE deployment ID. Optionally add **Required reviewers** so a second person approves each live deploy.
   - **Branches:** protect `main` (require a pull request). Create a `dev` branch.
8. **Test the pipeline:** push a small change to `dev` and check the **Actions** tab, then merge to `main` and confirm the LIVE URL shows it.
9. Record everything in `docs/RUNBOOK.md`.

## Day-to-day

- Small change: work on a branch, `clasp push` to TEST from your computer, try it, open a pull request into `main`.
- Shared testing: merge to `dev` so the TEST script matches the branch everyone is testing.
- Someone edited in the browser editor: `clasp pull` into a branch and commit it before the next deploy, or the next deploy will overwrite their edit.

## Troubleshooting

| Symptom | Likely cause |
|---|---|
| `User has not enabled the Apps Script API` | Step 1 not done for the account in `CLASPRC_JSON` |
| `invalid_grant` or `unauthorized` | The login in `CLASPRC_JSON` expired or was revoked; run `clasp login` again and replace the secret |
| Push works but the live URL shows old code | `DEPLOYMENT_ID` missing or wrong; check `clasp list-deployments` |
| Workflow skipped | `APPS_SCRIPT_DIR` not set, or the change didn't touch `builds/` |
| `Missing tab ...` in the app | `setupDatabase` hasn't been run against that environment's spreadsheet |

## Checklist

- [ ] Apps Script API on for the deploying account.
- [ ] TEST and LIVE scripts each have their own `DB_SPREADSHEET_ID`.
- [ ] `development` and `production` environments have `CLASPRC_JSON` and `SCRIPT_ID`; production has `DEPLOYMENT_ID`.
- [ ] `main` is protected and only org owners can edit workflows.
- [ ] A push to `dev` and a merge to `main` have both deployed successfully.
- [ ] The runbook names the secret's owner and how to rotate it.
