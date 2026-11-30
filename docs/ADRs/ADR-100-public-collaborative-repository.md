# ADR-100: This repository is public and built collaboratively

- **Status:** Accepted
- **Date:** 2026-11-30
- **Applies to:** this project only
- **Changes:** the default in ADR-004 and the `foresight` area that personal-account repositories are private. ADR-004's rules on data and secrets still apply in full.

## Context

The Signal Spotting App started as a solo project. It is now planned and built with colleagues across the Maricopa colleges, through the Strategic Foresight Community of Practice. Collaborators need to read the plan, discuss ideas, and propose changes without each needing to be invited before they can see anything.

The repository lives on Gordon's personal GitHub account (`ExploreLearnMake`). On a personal account, collaborators get write access but cannot be made admins, so only Gordon can change the repository's settings (ADR-007).

## Decision

- The repository is **public**. Under ADR-004 (D7), it holds only public-level content: no real signals, colleagues' names or emails, file IDs, internal details, or secrets. The content check is recorded in `docs/TAD.md`.
- Colleagues join as **collaborators** with write access. Anyone else can read, comment on issues, or fork and open a pull request.
- **Ideas, questions, and decisions start as GitHub issues.**
- Changes reach `main` by **pull request**. Gordon, as project lead, reviews changes to the plan (SPEC, TAD, ADRs). Any collaborator can review other changes.
- Where `AGENTS.md` and other template files say "Gordon," an AI assistant reads it as **the person it is working with**. Plan changes still go to Gordon for review in the pull request.
- Where the repository lives long term (this account or a GitHub organization with a second admin) is decided with the technology setup (SPEC OQ-1, OQ-8).

## Consequences

- Collaborators can see and discuss everything without waiting for an invitation.
- Every commit is public and permanent. A mistake, such as a real signal or a colleague's name, needs a history rewrite to remove, not just a new commit. Contributors check their changes before committing (see the README).
- Until a second admin exists, settings changes and adding collaborators depend on Gordon.

## Requirements (EARS)

| ID | Requirement |
|---|---|
| C1 | The repository shall contain only public-level content (ADR-004, D7). |
| C2 | When a change alters the SPEC, TAD, or an ADR, it shall reach `main` only by a pull request that Gordon has reviewed. |
| C3 | When a collaborator joins, they shall be pointed to the README's "Working on it" section. |
