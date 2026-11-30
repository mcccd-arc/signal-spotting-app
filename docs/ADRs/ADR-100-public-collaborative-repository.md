# ADR-100: This repository is public and built collaboratively

- **Status:** Accepted
- **Date:** 2026-11-30
- **Applies to:** this project only
- **Changes:** the `foresight` area's defaults, which put repositories on `ExploreLearnMake` and keep them private. ADR-004's rules on data and secrets still apply in full.

## Context

The Signal Spotting App started as a solo project. It is now planned and built with colleagues across the Maricopa colleges, through the Strategic Foresight Community of Practice. Collaborators need to read the plan, discuss ideas, and propose changes without each needing to be invited before they can see anything.

The repository started on Gordon's personal GitHub account (`ExploreLearnMake`), where collaborators cannot be made admins (ADR-007). Because the app is district-wide, it moved on 2026-11-30 to the `mcccd-arc` organization, which is part of Maricopa's GitHub Enterprise and has more than one owner.

## Decision

- The repository lives in the **`mcccd-arc`** organization (`mcccd-arc/signal-spotting-app`) and is **public**. Internal visibility was considered and not chosen: it would limit access to Maricopa GitHub Enterprise members, and colleagues outside the enterprise would each need an invitation. Under ADR-004 (D7), it holds only public-level content: no real signals, colleagues' names or emails, file IDs, internal details, or secrets. The content check is recorded in `docs/TAD.md`.
- Colleagues join as **collaborators** with write access. The organization requires two-factor authentication, so collaborators must turn it on. Anyone else can read, comment on issues, or fork and open a pull request.
- **Ideas, questions, and decisions start as GitHub issues.**
- Changes reach `main` by **pull request**, and `main` is protected: one approval is required, and `.github/CODEOWNERS` requires Gordon's review on the plan (SPEC, TAD, ADRs, `AGENTS.md`, `CLAUDE.md`) and on `.github/`. Any collaborator can review other changes.
- Where `AGENTS.md` and other template files say "Gordon," an AI assistant reads it as **the person it is working with**. Plan changes still go to Gordon for review in the pull request.

## Consequences

- Collaborators can see and discuss everything without waiting for an invitation.
- Every commit is public and permanent. A mistake, such as a real signal or a colleague's name, needs a history rewrite to remove, not just a new commit. Contributors check their changes before committing (see the README).
- Organization owners other than Gordon can manage the repository if he is unavailable (ADR-007, O5).

## Requirements (EARS)

| ID | Requirement |
|---|---|
| C1 | The repository shall contain only public-level content (ADR-004, D7). |
| C2 | When a change alters the SPEC, TAD, or an ADR, it shall reach `main` only by a pull request that Gordon has reviewed. |
| C3 | When a collaborator joins, they shall be pointed to the README's "Working on it" section. |
