# Profile: communication

**When to use it:** one message that asks people to know or do something soon. Newsletters, announcements, emails to a group, calls for proposals or participation, event invitations, website news items, short updates to sponsors.

**Decided by:** ADR-003 and ADR-009, with ADR-001, ADR-004, ADR-006, and ADR-008 applying in full.

## Decisions already made

- **One audience, one message, one call to action** (a newsletter is a set of short items that each follow this rule). The call to action says exactly what to do, how, and by when, and its response can be counted (registrations, replies, clicks).
- **Context → Instruction → Application** (ADR-009), compressed: why this matters to the reader, what to know or do, then what happens next for them.
- **Short.** Emails and announcements: aim for under 250 words. Newsletter items: under 150 words each, with a link for more. The BRIEF can set a different length.
- **Subject line or headline** states the point or the action ("Register by Nov 14: AI in the Classroom workshop"), not the category ("November Update").
- **Area templates are copied, never edited** (ADR-009). The ARC newsletter, for example, always starts from a copy of `D:\AI\work\Template Files\arc-newsletter-template.docx`.
- **Recurring messages match past issues** in `docs/areas/<area>/reference/` unless the BRIEF says to change them.
- **Email is accessible:** real headings, descriptive links, alt text on images, nothing that only works as an image, and a plain-text version or a message that reads well with images off.
- **Brand content rules apply,** such as full college names on first reference and required statements (EEO, residency notes) listed in the area's brand skill.
- **The AI drafts; Gordon sends.** Nothing is sent, scheduled, or posted by the AI (ADR-009).

## Folder layout

```
builds/
  <message-name>/
    message.md      <- subject or headline, body, call to action, plain-text notes
    final/          <- the copied template filled in, once approved
```

## Produce it

1. For a short message, the OUTLINE can be a few lines: the subject, the point, the call to action, and must-include items (prompt 02).
2. Draft (prompt 04). For a newsletter, draft item by item.
3. Review (prompt 06), including reading the subject line and first two sentences alone: do they carry the message?
4. Once Gordon approves, fill in the copied template (if any) and hand it to Gordon to send.

## Checklist before calling it done

- [ ] One message and one call to action per message or newsletter item, with a deadline if there is one.
- [ ] The subject line or headline states the point or the action.
- [ ] Within the length target.
- [ ] Every BRIEF must-include item is present.
- [ ] Links have descriptive text; images have alt text; it reads well with images off.
- [ ] Brand content rules and required statements are included (ADR-006).
- [ ] Any area template was copied, not edited.
- [ ] Labeled DRAFT until Gordon approves it; the AI hasn't sent anything (ADR-009).
