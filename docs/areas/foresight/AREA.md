# Area: Strategic Foresight Community of Practice

**In one sentence:** A district-wide community of practice that brings futures thinking and strategic foresight (signal spotting, STEEPLED scanning, consequence mapping) into planning across the Maricopa colleges.

## Defaults

| Setting | Value |
|---|---|
| **Key** | `foresight` |
| **Sign-in organization** (ADR-005) | Maricopa County Community College District Google Workspace: employees at all ten colleges and the District Office. Student `@maricopa.edu` accounts are outside it. |
| **Apps Script access setting** | *Anyone within Maricopa County Community College District* |
| **GitHub home** (ADR-007) | `mcccd-arc` organization (Maricopa GitHub Enterprise; more than one owner; two-factor authentication required) |
| **Repository visibility** | public, for collaboration across the colleges (ADR-100); the repository holds only public-level content (ADR-004, D7) |
| **Repository naming** | `foresight-<short-name>` (e.g., `foresight-signals`) |
| **Brand** (ADR-006) | Maricopa Community Colleges (district), `skills/brand-maricopa.md` |
| **Shared drive for files and app data** | CoP shared drive [CONFIRM: exact name] |
| **Local projects folder** | `D:\AI\work\Strategic Foresight Projects` |
| **Default document formats** | .docx, .pptx, .xlsx; Google files when they live on the CoP shared drive |
| **Owner line for SPEC and BRIEF** | Gordon Inman, Strategic Foresight Community of Practice [CONFIRM: title] |
| **Support contact for apps** | [CONFIRM] |

## About this area

The community of practice collects signals of change across the STEEPLED categories (Social, Technological, Economic, Environmental, Political, Legal, Ethical, Demographic). It tags them with AI help, links them to the district's strategic plans, and runs foresight sessions using Institute for the Future (IFTF) tools such as "Draw Out Consequences." Its first major build is the Maricopa Signals (Signal Spotting) app.

## Gordon's role

[CONFIRM: convener, lead, or co-lead.] Gordon brings long-standing IFTF foresight practice, designs the CoP's systems and sessions, and connects foresight with AI in conference talks and workshops.

## Audiences

1. CoP members across the colleges
2. College presidents and leadership teams (for foresight sessions and strategic planning)
3. Conference and workshop audiences
4. District strategic planning staff

## Stakeholders and approvals

| Role | Involvement |
|---|---|
| CoP members | Contributors (signals) and users |
| District strategic planning | Alignment of signals with strategic plan goals |
| College leadership | Partners for facilitated sessions |

**Who approves what:**

- [CONFIRM: does the CoP have a sponsor who approves district-facing outputs?]
- Anything with legal exposure that uses the Maricopa brand: District Marketing and Communications.

## Recurring deliverables

| Deliverable | Profile | Notes |
|---|---|---|
| Signal collection and browsing tools | `embed` / `apps-script-webapp` / project ADR | Signal Spotting already has its own architecture (below) |
| Foresight sessions and workshops | `workshop` | Often discussion-format: confirm which type |
| Conference presentations | `workshop` or `report` | Connect foresight with AI; push toward long-horizon thinking |
| Signal digests and member updates | `communication` | |

## Governance flags

- **Members at every college can sign in** to apps deployed to *Anyone within Maricopa County Community College District* (ADR-005). Signal Spotting's plan for its own Google sign-in through a small write service was based on the old Rio-only assumption: revisit it before building. It needs a project ADR only if it must serve people outside the organization.
- **Public repository.** Anyone can read it. Keep real signals, colleagues' names and emails, file IDs, internal details, and secrets out of every file, commit, issue, and pull request (ADR-004, ADR-100).
- **Org membership isn't required to contribute.** Add colleagues who aren't in the `mcccd-arc` organization as outside collaborators on this repository, so they don't get read access to ARC's other repositories.
- Scenarios and forecasts aren't predictions or policy. Label them clearly when they go to leadership.

## Related work and folders

- `D:\AI\work\Strategic Foresight Projects\Signal Spotting App`: design spec, functional spec, technical architecture (Phase 1: GitHub Pages + JSON + a serverless write service)

## Notes for the AI

- Gordon's three expertise threads: building systems for sustained transformation, exploring possibilities through strategic foresight, and bridging expertise through facilitative collaboration.
- Prefer long-horizon framing (ten years or more) over near-term planning language.

## Open items

- [ ] Exact name of the CoP shared drive.
- [ ] Gordon's title in the CoP, and any sponsor.
- [ ] Support contact for CoP apps.
