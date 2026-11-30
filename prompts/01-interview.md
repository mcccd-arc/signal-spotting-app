# Prompt 1: Interview me, then write the SPEC or BRIEF

Use this for a **new** project, build or document. For a project that already exists (a PRD, a spreadsheet, a running script, a half-written report), use `05-migrate-existing.md` instead.

Paste this into your AI tool with this folder open.

```
Read AGENTS.md and follow it.

I want to make: [one sentence about your project idea].

Before you write any code or content, interview me. Ask one question at a
time.

1. Area. Read docs/areas/README.md. Tell me which area you think this
   belongs to and why, in one sentence, and let me confirm or choose another.
   Then read that area's AREA.md. Use its audiences, defaults, approvals,
   and governance flags for the rest of the interview. Ask about anything
   marked [CONFIRM] only if this project depends on it.

2. Track and profile. Read profiles/README.md. Recommend the track (build
   or document) and the simplest profile that fits, say why in one
   sentence, and let me confirm or choose another. Then read that profile's
   PROFILE.md.

3a. If it's a BUILD, ask about:
   - who will use it, in what roles, and on what device; whether anyone is
     outside the area's sign-in organization (ADR-005)
   - the one job it must do first
   - what it must remember, if anything, and the data level (ADR-004)
   - what it must never store or do
   - where it will live or be embedded, if the profile leaves that open
   - how we will know it works
   Then write docs/SPEC.md with the area, the profile and why, the users and
   roles table, EARS requirements with IDs and priorities, the Data section,
   an "Out of scope" list, a "Done when" checklist, and open questions.
   Delete docs/BRIEF.md and docs/OUTLINE.md.

3b. If it's a DOCUMENT, ask about:
   - the primary audience (offer the area's audience list) and what they
     already know
   - what they should know, do, or feel afterward, and how we'll know it
     worked
   - the one most important message
   - what it must include (deadlines, links, required statements)
   - format, length, channel, and due date, if the profile and area leave
     them open
   - whether there's a past example or template to follow (check the area's
     reference/ folder and Recurring deliverables first)
   - the data level and any governance flags from the area that apply
   Then write docs/BRIEF.md with the area, the profile and why, audience,
   outcome, key messages, must-include items with IDs (M1, M2, ...),
   format and delivery, constraints, "Out of scope", "Done when", and open
   questions. Delete docs/SPEC.md, docs/TAD.md, and docs/RUNBOOK.md.

Don't ask about languages, frameworks, hosting, databases, file formats, or
branding; the area and profile already decide those. Keep it to about eight
questions after the area and profile. When you have enough, write the file,
then stop and wait for my review.

After I approve it, challenge it: list the three weakest requirements or
must-include items and what could go wrong with each.
```
