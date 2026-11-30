# Profiles

A profile is the kind of project you're making. Picking one answers the technology or format questions ahead of time, so the interview can focus on what the project must do or say (ADR-003). The project's **area** (`docs/areas/`) fills in the local details a profile leaves open: the sign-in organization, GitHub home, brand, and shared drive (ADR-008).

## Pick one

**First, the track.** Is the result something people *use* (an app, a tool, a calculator)? That's the **build** track. Is it something people *read, attend, or follow* (a session, a report, a plan, a message)? That's the **document** track.

**Build track.** Go down the list and stop at the first "yes."

| Question | If yes, use |
|---|---|
| Does it need to remember records, know who is using it, give different people different permissions, or send emails or calendar invites? | `apps-script-webapp` |
| Otherwise: one screen, nothing saved, usable by anyone | `embed` |

If you're unsure, pick the simpler one (`embed`). It's easier to move up a profile later than to remove a database you didn't need.

**Document track.** Pick the one that matches how the audience will meet it.

| Question | If yes, use |
|---|---|
| Will people attend it, live or recorded: a training, a workshop, a facilitated session, a conference talk? | `workshop` |
| Is it one message asking people to know or do one thing soon: a newsletter, an announcement, an email, a call for proposals? | `communication` |
| Will people follow it step by step to get something done: a project plan, a workflow, an SOP, a charter, a rebuild kit? | `plan` |
| Otherwise: people read it to understand or decide: a report, a proposal, a board update, a grant concept, a guidance page | `report` |

## What each profile decides

| Track | Profile | Produces | Plan template | Stores data | Sign-in |
|---|---|---|---|---|---|
| Build | [`embed`](embed/PROFILE.md) | One HTML file, no dependencies | `TAD.md` | No | None |
| Build | [`apps-script-webapp`](apps-script-webapp/PROFILE.md) | Apps Script web app with a Google Sheet on the area's shared drive | `TAD.md` | Yes | The area's sign-in organization, on an allow list |
| Document | [`workshop`](workshop/PROFILE.md) | Facilitator guide, participant materials, optional slides | `OUTLINE.md` | No | n/a |
| Document | [`report`](report/PROFILE.md) | One document with a summary up front | `OUTLINE.md` | No | n/a |
| Document | [`plan`](plan/PROFILE.md) | Steps with owners, dates, and decision points | `OUTLINE.md` | No | n/a |
| Document | [`communication`](communication/PROFILE.md) | One message, one call to action | `OUTLINE.md` | No | n/a |

Combining profiles: a project can have more than one part, such as an internal app plus a public embed that explains it, or a workshop plus a follow-up email. Write one SPEC or BRIEF for the whole project and pick the profile for the main part. Describe each other part in the TAD's Components section or the OUTLINE's supporting materials, and add a short ADR naming the extra part's profile. If the parts are on different tracks and both are substantial, make two projects.

## Inside each profile folder

- `PROFILE.md`: when to use it, the decisions already made, the layout under `builds/`, how to produce, run, or deploy it, and the checklist before it counts as done.
- `TAD.md` (build) or `OUTLINE.md` (document): the planning template for this profile. Prompt 02 copies it to `docs/`.
- `starter/` (optional): starter files. Prompt 04 copies them into `builds/<project-name>/` in its first task.

## Adding a profile

Copy the folder closest to what you want, rename it, change the decisions, and add a row to both tables above, to ADR-003, and to the profile list in `docs/SPEC.md` or `docs/BRIEF.md`. Candidates already discussed: `sheets-automation`, `static-site`, `artifact`, `presentation`.
