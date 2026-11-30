# Signal Spotting App

A district-wide tool where Maricopa employees add and browse **signals of change**, link them to **drivers of change**, and build a shared evidence base for foresight training and, later, strategic planning. Working title: Maricopa Signals.

This is a collaborative project. Colleagues from across the Maricopa colleges are planning and building it together through the Strategic Foresight Community of Practice.

- **Status:** Planning. The earlier design documents in [`source/`](source/) have been brought into the template format (SPEC, TAD, ADRs, TASKS), and the open questions are being worked through as a group.
- **Area:** Strategic Foresight Community of Practice (`foresight`)
- **Project lead:** Gordon Inman
- **Contributors:** Maricopa colleagues in the Community of Practice. Anyone in the district who wants to help is welcome (see [Working on it](#working-on-it)).
- **Started:** 2026-11-19, from the Work Project Template. Earlier design work: October 2026.
- **Home:** [`mcccd-arc/signal-spotting-app`](https://github.com/mcccd-arc/signal-spotting-app), the AI Resource Center's GitHub organization, because the app is district-wide.
- **Visibility:** public, so collaborators can see and contribute (ADR-100). Everything in this repository must be public-level: no real signals, colleagues' names or emails, file IDs, internal details, or secrets (ADR-004, D7).

## Roadmap

What we need to do, in order. Each step links to the documents where the work happens.

- [ ] **Finish planning the features and functionality.** Settle the requirements in [`docs/SPEC.md`](docs/SPEC.md), answer the open questions (OQ-4 to OQ-7), and decide which of the [ideas below](#ideas-were-exploring) belong in the first version (OQ-10).
- [ ] **Decide how people sign in.** Settle who gets in, what each role can do, and how anonymous posting works (OQ-2, OQ-3, ADR-005). Sign-in has to work everywhere a signal can be submitted, including a browser extension or phone if we build them.
- [ ] **Choose the technology.** Compare the options against the decision criteria in the SPEC (OQ-1), get a review from a programming faculty member, and record the choice in an ADR.
- [ ] **Build the app.** Work through [`docs/TASKS.md`](docs/TASKS.md), test every requirement, complete the accessibility checks (ADR-001), and fill in [`docs/RUNBOOK.md`](docs/RUNBOOK.md) before anyone else depends on it.

## Ideas we're exploring

These came out of conversations among the collaborators. None of them is a requirement yet. Each one is open question OQ-10 in the SPEC until we decide whether it belongs in the first version, a later phase, or not at all.

- **A browser extension for submitting signals.** Spot a signal while reading an article, click the extension, and send the page's link, title, and any highlighted text to the submission form. This affects the sign-in decision, because the extension would need to know who is submitting.
- **AI to help analyze and categorize signals for Maricopa.** Suggest a category and STEEPLED tags, related drivers, and how a signal might connect to the district's strategic plan goals. A person would confirm the suggestions. We would need to use an AI tool the district has approved for internal data, because signals and submitter names are internal.
- **A mobile app.** Capture a signal on the go. One option is to start with a web app that works well on phones and can be added to the home screen, then decide whether a separate app is worth building and maintaining.

Have another idea? Open an issue on GitHub and describe it.

## Where things are

- What it must do: [`docs/SPEC.md`](docs/SPEC.md)
- How it works: [`docs/TAD.md`](docs/TAD.md)
- Build checklist: [`docs/TASKS.md`](docs/TASKS.md)
- Running and handing it off: [`docs/RUNBOOK.md`](docs/RUNBOOK.md)
- Decisions: [`docs/ADRs/`](docs/ADRs/) (project decisions start at ADR-100)
- Earlier design documents (source material): [`source/`](source/)

## Working on it

### Getting access

1. Create a free GitHub account if you don't have one. Your GitHub username is public, so choose one you're comfortable with.
2. Turn on two-factor authentication for your GitHub account. The `mcccd-arc` organization requires it.
3. Ask Gordon to add you as a collaborator. You'll get an email invitation from GitHub.
4. If you'd rather not join yet, you can still read everything here, comment on issues, or fork the repository and open a pull request.

### How we work together

- **Discuss in issues.** Questions, ideas, and decisions start as GitHub issues, so everyone can follow them and the discussion stays with the project.
- **Plan before building.** Changes to what the app does go into the SPEC first. Code comes after the plan is agreed.
- **Work on a branch and open a pull request.** Don't commit straight to `main`. Fill in the pull request template. Gordon, as project lead, reviews changes to the plan (SPEC, TAD, ADRs) before they're merged, and any collaborator can review the rest.
- **Record decisions.** When the group settles something, update the SPEC and, for anything significant, add an ADR numbered from ADR-100.

### Using an AI assistant

You don't need one, but many of us use one. Open this folder in an AI coding tool such as Claude Code. It will read [`AGENTS.md`](AGENTS.md), which tells it how this project works, and it will stop for review after each planning step.

### Keep the repository public-safe

Anyone on the internet can read this repository. Before you commit, check that your changes contain:

- No real signals, or names, emails, or other details of colleagues. Use invented examples.
- No passwords, API keys, tokens, or files from your computer's login setup.
- No links to internal Google files, file IDs, or internal-only details.

Real signals and people's information belong only in the running app, never in the repository.
