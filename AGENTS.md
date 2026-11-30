# AGENTS.md

Instructions for any AI agent or assistant working in this repository. Read this file before doing anything else.

## This project is collaborative and public

Read this first, then `docs/ADRs/ADR-100-public-collaborative-repository.md`.

- Colleagues across the Maricopa colleges work on this project with Gordon, who is the project lead. Where this file says "Gordon," read it as the person you are working with. Interview them, explain tradeoffs to them, and stop for their review.
- Changes to the SPEC, TAD, or ADRs still need Gordon's review before they are merged into `main`, through a pull request. Work on a branch, not on `main`.
- The repository is **public** (ADR-100). That replaces the ADR-004 line below that personal-account repositories are private. Never write a real signal, a colleague's name or email, a file ID, an internal detail, or a secret into any file, commit message, issue, or pull request.

This repository was created from Gordon Inman's **Work Project Template**. It holds **one project**, which belongs to one primary **area** of his work (`docs/areas/`), and is on one of two **tracks**: a build (software) or a document.

## The rule

All projects start with a written plan that Gordon reviews before anything is built or drafted:

- **Build track:** a specification (`docs/SPEC.md`) with requirements written in EARS (Easy Approach to Requirements Syntax). All code includes documentation (JSDoc for JavaScript and Apps Script).
- **Document track:** a brief (`docs/BRIEF.md`), then an outline, then a draft (ADR-009).

Projects keep their documentation in Markdown.

## Order of work

1. **Read first.** Read `docs/SPEC.md` or `docs/BRIEF.md` (whichever is filled in), the plan (`docs/TAD.md` or `docs/OUTLINE.md`), `docs/TASKS.md`, and every file in `docs/ADRs/` before proposing or producing anything.
2. **Find the area.** The SPEC or BRIEF names the primary area. Read `docs/areas/<area>/AREA.md` next, and use its Defaults table wherever a template file says "the area's …" (ADR-008). If a value you need says **[CONFIRM]**, ask. If no area is named yet, the area is the first interview question.
3. **Find the track and profile.** Once the SPEC or BRIEF names a profile, read `profiles/<profile>/PROFILE.md` and any skill in `skills/` that the plan uses, including the area's brand skill.
4. **No plan, no work.** If `docs/SPEC.md` and `docs/BRIEF.md` both still contain template placeholders, don't write code or draft content. Interview Gordon using `prompts/01-interview.md` (new project) or `prompts/05-migrate-existing.md` (existing project), then write the SPEC or BRIEF.
5. **Pick the area, track, and profile early.** Recommend the simplest profile that fits and say why (ADR-003, `profiles/README.md`).
6. **One question at a time.** When interviewing, ask a single question, wait for the answer, then ask the next.
7. **Stop for review.** After writing or changing the SPEC, BRIEF, TAD, OUTLINE, or TASKS, stop and ask Gordon to review before continuing.
8. **Make only what the plan calls for.** Anything listed under "Out of scope" stays out. If you think something is missing, ask; don't add it.
9. **Work the task list in order** when there is one. Check off each task in `docs/TASKS.md` when it passes its check.
10. **Check against the plan.** When the work is done, list every requirement (build) or must-include item (document) with pass or fail, then go through the profile's checklist. For documents, use `prompts/06-review.md`.

## Decisions already made

Don't reopen these unless Gordon explicitly asks to change one. If he does, write a new ADR that replaces the old one.

- **ADR-001, accessibility:** WCAG 2.2 AA target, WCAG 2.1 AA minimum, for interfaces and documents alike. Not a later step.
- **ADR-002, single-file embed:** the decisions for the `embed` profile.
- **ADR-003, tracks and profiles:** every project picks a track (build or document) and one profile in `profiles/`; its `PROFILE.md` lists decisions already made.
- **ADR-004, data, privacy, and secrets:** record the data level (public, internal, protected); store only what's needed; no protected student data without written approval; no personal data or secrets in the repository; personal-account repos are private.
- **ADR-005, access and identity:** internal apps are limited to signed-in accounts in the area's sign-in organization on an allow list, with roles checked on every server call.
- **ADR-006, brand:** the area's brand skill supplies the `--brand-*` tokens and contrast rules. Accent colors are never text on a light background.
- **ADR-007, ownership and handoff:** the repository lives in the area's GitHub home; changes go through it; deployed projects have a complete `docs/RUNBOOK.md`.
- **ADR-008, areas:** each project names one primary area, and its `AREA.md` supplies local values and context.
- **ADR-009, document track:** BRIEF → OUTLINE → DRAFT, a review at each step; drafts are labeled DRAFT; nothing is sent or published by the AI.

Because the area and profile answer the platform and format questions, don't ask about frameworks, languages, hosting, databases, file formats, or branding during the interview beyond choosing the area and profile. Ask only the questions they leave open. Spend the rest on what the project must do or say, who it's for, and what data it touches.

## Working with Gordon

- Ask clarifying questions when the audience, purpose, or format is unclear, rather than guessing and backtracking.
- If there's a better approach than the one he asked for, say so and explain the tradeoff.
- Write for a broad audience, from students to administrators, unless the plan says otherwise. Plain language first.
- Flag anything that touches policy, compliance, FERPA, or district governance (the area's Governance flags list what to watch for). Don't make those calls yourself.

## Writing requirements in EARS (build track)

| Pattern | Template |
|---|---|
| Ubiquitous | The `<system>` shall `<response>`. |
| Event-driven | When `<trigger>`, the `<system>` shall `<response>`. |
| State-driven | While `<state>`, the `<system>` shall `<response>`. |
| Unwanted behavior | If `<condition>`, then the `<system>` shall `<response>`. |
| Optional feature | Where `<feature is included>`, the `<system>` shall `<response>`. |

Keep each requirement to one testable behavior. Give each one an ID (R1, R2, and so on) so tasks and tests can point to it. Large projects may group IDs by module (KEY-1, SCH-1) as long as each ID is unique. Document projects use must-include IDs (M1, M2) in the BRIEF the same way.

## Code conventions (build track)

- Document every function with JSDoc (purpose, parameters, return value).
- Use semantic HTML before ARIA. Every control is reachable and usable by keyboard.
- Plain HTML, CSS, and JavaScript first. Before adding any framework, library, or dependency the profile doesn't already include, stop and ask: say what it is, why it's needed, and what it means for someone who isn't a developer and has to maintain it.
- Keep code readable over clever. The people maintaining it may not be developers, and may be someone other than the original builder.
- Never write a real secret, real personal data, or a real record into a tracked file. Use invented sample data.

## Where things go

- The deliverable (code or draft): `builds/<project-name>/`, laid out as the profile's `PROFILE.md` shows
- Area details and reference files: `docs/areas/<area>/`
- How to run, deploy, and hand off a deployed build: `docs/RUNBOOK.md`
- Prompts used during the project: `prompts/`
- Profiles (kinds of project and their defaults): `profiles/`
- Shared know-how (brands, Google Workspace, deployment): `skills/`
- New decisions worth recording: a new file in `docs/ADRs/` (copy the format of ADR-001), numbered from ADR-100 so project decisions don't collide with template decisions
