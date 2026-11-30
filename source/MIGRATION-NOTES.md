# Migration notes: source documents to the template format

Written 2026-11-19 while moving the three design documents in this folder into `docs/SPEC.md`. Delete this file with `source/` once the TAD, ADRs, and TASKS are approved.

## Where each original requirement went

| Original (technical-architecture.md) | Now | Note |
|---|---|---|
| AUTH-1 | AUTH-1 | Sign-in is now required to see any data, not only to write |
| AUTH-2 (browse without sign-in) | Dropped | Conflicts with ADR-004 D6 and ADR-005 I1 |
| AUTH-3 to AUTH-6 (ID token, domain claim) | TAD | Mechanism for the GitHub Pages candidate only; the SPEC keeps the behavior in AUTH-1, 2, 4, 5 |
| SUB-1, SUB-3 | SUB-1 | Merged |
| SUB-2 | SUB-2 | |
| SUB-4 | SUB-3 | Errors named in text beside the field (ADR-001) |
| SUB-5 to SUB-8 | SUB-4 | Merged |
| SUB-9, SUB-10 | SUB-5 | College and role now come from the user's own record, not the Google profile (ADR-005 I6) |
| ANON-1 to ANON-3 | ANON-1, ANON-2 | Pending OQ-3 |
| ANON-4 (no backfilling identity) | OQ-3 | Conflicts with ADR-005 I5 |
| BROWSE-1 to BROWSE-5 | BROWSE-1 to BROWSE-6 | Split by priority |
| RATE-1 to RATE-3 | RATE-1, RATE-2 | |
| DRV-1 | DRV-1 | |
| DRV-2, DRV-3 | DRV-3 | |
| DRV-4 | DRV-1, DRV-3 | |
| DRV-5 | DRV-4 | |
| (implied by a curated library) | DRV-2 | Maintainers add drivers directly |
| REPORT-1, REPORT-2 | REPORT-1 | |
| REPORT-3, REPORT-4 | REPORT-2 | |
| REPORT-5 | REPORT-3 | |
| REVIEW-1, REVIEW-2 | DRV-3, REPORT-3 | Already covered |
| REVIEW-3, REVIEW-4 | REPORT-4, REPORT-5 | |
| DATA-1 (four JSON files) | TAD | Storage layout, not behavior |
| DATA-2, DATA-3 | DATA-1 | |
| DATA-4 | SUB-5 | |
| (new, from the template) | DATA-2, DATA-3 | ADR-005 I5 and ADR-004 D3 |
| NFR-1 | NFR-1 | Raised to WCAG 2.2 AA (ADR-001) |
| NFR-2 | NFR-2 | |
| NFR-3 (noindex) | TAD | Candidate A only; sign-in replaces hiding the site |
| NFR-4 | SUB-8 | |
| NFR-5 | BROWSE-7 | |

## Where the other content went

- **design-spec.md:** purpose, users, and success criteria go to the SPEC. The design principles (open posting, real names with optional anonymity, placeholder features, batch review) become project ADRs from ADR-100. The roadmap becomes TASKS phases. The risk log went to SPEC open questions and the OQ-1 concerns list.
- **functional-spec.md:** the data model goes to the TAD. Core flows are covered by the requirements. The seed-content plan becomes a task and OQ-6. Deferred features are in the SPEC's Out of scope.
- **technical-architecture.md:** behaviors are in the SPEC; components and schema go to the TAD.

## Decisions still open

OQ-1 platform, OQ-2 access, OQ-3 anonymity. Each is listed with its options in `docs/SPEC.md`.
