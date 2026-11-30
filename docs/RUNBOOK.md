# RUNBOOK: Signal Spotting App

> Template (ADR-007). Required before a deployed project is used by others. Write it for someone who has never seen this project and has to keep it running. Never put secret values here, only their names and where they live.

## At a glance

| | |
|---|---|
| **What it does** | [one sentence] |
| **Who uses it** | [roles] |
| **Profile** | [embed / apps-script-webapp] |
| **Live URL** | [web app or Pages URL] |
| **Area** | [area key: see `docs/areas/<area>/AREA.md`] |
| **Repository** | `[area's GitHub home]/[repo-name]` |
| **Business owner** | [name, role: decides what it should do] |
| **Technical owner** | [name, role: deploys and fixes it] |
| **Backup technical contact** | [name, role] |

## Where things live

| Thing | Location | Owned by (account) |
|---|---|---|
| Source code | `[area's GitHub home]/[repo-name]` | [org, or the personal account and its backup admin (ADR-007)] |
| Apps Script project | [script ID, or link] | [Google account] |
| Database spreadsheet | [file name, the area's shared drive and folder] | [shared drive] |
| Archive files | [folder] | [shared drive] |
| Calendar | [calendar name] | [Google account] |
| Logo and assets | [folder] | [shared drive] |

## Secrets and credentials

| Secret | Where it lives | Owner | How to rotate |
|---|---|---|---|
| `CLASPRC_JSON` | GitHub → repo → Settings → Secrets and variables → Actions | [person] | Run `clasp login` as the deploying account, then replace the secret (see `skills/clasp-deploy.md`) |
| [e.g., webhook URL] | [Script Properties] | [person] | [steps] |

## Deploy

- **Normal deploy:** merge a pull request into `main`. GitHub Actions pushes the code and updates the live deployment. Check the run under the repo's **Actions** tab.
- **Test changes first:** push to the `dev` branch to update the test copy, then try it at the test URL: [URL].
- **Roll back:** in GitHub, revert the merge commit and merge the revert. Or, in the Apps Script editor, go to **Deploy → Manage deployments**, edit the live deployment, and choose an earlier version.

## Scheduled jobs (triggers)

| Job | Function | When | Created by (account) |
|---|---|---|---|
| [e.g., weekly digest] | [`sendWeeklyDigest`] | [Mondays 7 am] | [account] |

## Routine tasks

| Task | How often | Steps |
|---|---|---|
| [e.g., add a new term's sections] | [each term] | [steps] |
| [e.g., run the archive] | [start of each term] | [steps] |

## Transfer ownership (when the deploying person changes)

1. Add the new owner as an admin on the GitHub repository. If the repository is on a personal account, transfer it to the new owner or to an organization first.
2. Share the Apps Script project and database spreadsheet with the new owner as editor (or move them to the shared drive if they aren't there).
3. The new owner runs `clasp login` and replaces the `CLASPRC_JSON` secret (`skills/clasp-deploy.md`).
4. The new owner creates a new deployment (it will run as them) and updates the `DEPLOYMENT_ID_PROD` variable and the live URL wherever it is linked.
5. Re-create every trigger in the table above under the new owner's account, then delete the old owner's triggers.
6. Check calendar access, mail sending, and the Settings tab.
7. Update this runbook, including the table at the top.

## Known issues and gotchas

- [e.g., "Apps Script runs time out at 6 minutes, so the archive job processes one year at a time."]
