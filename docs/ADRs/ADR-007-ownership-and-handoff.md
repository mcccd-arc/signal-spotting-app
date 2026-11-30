# ADR-007: Projects live in the area's GitHub home and can be handed off

- **Status:** Accepted
- **Date:** 2026-10-30 (universal version; first written 2026-10-17 for STEM Initiatives)
- **Applies to:** every project built from this template that is deployed, published, or used by others

## Context

Tools have been lost when the person who built them left: an equipment tracker half-finished, a key tracker with gaps, scripts that only ran under one person's Google account. District departmental accounts have email only, with no Calendar or Workspace access, so Apps Script apps always run under a person's account. Documents get lost the same way, when the only copy sits in one person's My Drive.

Different areas keep code in different places. The STEM department has the `rsc-stem` organization. District work (ARC, the Foresight CoP) and personal tools live on Gordon's personal GitHub account, `ExploreLearnMake`, for now. A personal account can't have a second owner, so its handoff needs extra care.

Nothing about that can be fully avoided, but it can be written down so someone else can take over.

## Decision

- **Home:** every project lives in its own repository in the area's **GitHub home** (`AREA.md`), with the area's visibility and naming. Personal copies and files on a desktop are not the source of truth.
- **Two people can administer it.** In an organization, at least two org owners. On a personal account, add a trusted collaborator with admin rights before others depend on the tool, or transfer the repository to an organization.
- **Changes go through the repository.** For Apps Script projects, the repository is the source of truth and GitHub Actions deploys it (see the `apps-script-webapp` profile). Edits made directly in the Apps Script editor are pulled back into the repository the same day. For documents, the source (Markdown draft, OUTLINE, BRIEF) stays in the repository, and the final file goes to the area's shared drive.
- **Every deployed project has `docs/RUNBOOK.md`,** filled in before first use by anyone other than its builder. It covers who owns the deployment, where the data lives, every secret and its owner, how to deploy and roll back, and how to transfer ownership. A tool only Gordon uses (the `personal` area) needs a runbook the day someone else starts using it.
- **The `main` branch is protected** where the GitHub home allows it: changes arrive by pull request, and only owners can edit `.github/workflows/`.
- **Moving areas:** when a project changes area (a personal tool adopted by a department, say), move the repository to the new area's GitHub home, update the SPEC or BRIEF, and follow the runbook's transfer steps.

## Consequences

- A new staff member, co-chair, or successor can find, run, and redeploy any project.
- A little more ceremony than editing a script in place. That is the point.

## Requirements (EARS)

| ID | Requirement |
|---|---|
| O1 | Each project shall have its own repository in the area's GitHub home. |
| O2 | Before a project is first used by people other than its builder, `docs/RUNBOOK.md` shall be complete (build projects) or the final files shall be on the area's shared drive (document projects). |
| O3 | When the deploying account changes, the runbook's transfer steps shall be followed and the runbook updated. |
| O4 | If code is edited outside the repository, then it shall be pulled back into the repository before the next deploy. |
| O5 | Where a repository is on a personal account and others depend on it, a second admin shall be added or the repository moved to an organization. |
