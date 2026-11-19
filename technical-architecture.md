# Maricopa Signals — Technical Architecture Document (Phase 1)
*(companion to design-spec.md and functional-spec.md)*

Status: Draft for Fall build — GitHub Pages + JSON stack
Scope: **Phase 1 (Fall prototype) only.** Phase 2 (real web app/DB) is explicitly out of
scope for this document — see functional-spec.md §1 for that direction of travel.
Last updated: 2026-07-29

---

## 1. Purpose

This document defines the concrete technical architecture for the Phase 1 prototype, and
specifies expected system behavior using the **EARS (Easy Approach to Requirements
Syntax)** notation. The intent is to give Claude Code (or any implementer) an unambiguous,
testable definition of scope — if a behavior isn't described by a requirement below, it isn't
in scope for Phase 1.

## 2. Architecture Overview

A key constraint drives this architecture: **GitHub Pages serves static files only** — it
cannot run server-side code or accept authenticated writes. But signals need to be
submitted by real, Google-authenticated Maricopa users, and the GitHub repo's write
credentials can never be exposed to the browser. That means a pure "static site + JSON
files" design can serve *reads* directly, but *writes* need one small piece of
server-side logic in between.

**Components:**

| Component | Role | Where it runs |
|---|---|---|
| **Client** | Static front-end: HTML/CSS/JS. Renders signal list/detail, submission form, driver library, disabled rating control, report action. Handles Google Sign-In. | GitHub Pages |
| **Write Service** | Small serverless function. Verifies the submitter's Google ID token, then commits validated changes to the Repository via the GitHub API. Holds the GitHub write credential — never exposed to the Client. | A free-tier serverless platform (e.g., Cloudflare Worker or Netlify Function) |
| **Repository** | The GitHub repo itself, acting as the data store: JSON files for signals, drivers, driver proposals, and reports, plus the static site source. | GitHub (GitHub Academy/Enterprise) |

**Read path** (no auth required):

```mermaid
flowchart LR
    A[Client - GitHub Pages] -->|fetch signals.json / drivers.json| B[Repository - JSON files]
```

**Write path** (auth required):

```mermaid
flowchart LR
    A[Client] -->|1. Google Sign-In| G[Google Identity Services]
    G -->|2. ID token| A
    A -->|3. submit signal + ID token| W[Write Service]
    W -->|4. verify token domain| G
    W -->|5. validate + commit via GitHub API| R[Repository]
    R -->|6. rebuild triggers| A
```

**Review path** (maintainer only, manual/batch, every 2–3 weeks):

```mermaid
flowchart LR
    M[Maintainer] -->|review| P[driver-proposals.json / reports.json]
    M -->|approve/resolve via Write Service or direct repo edit| R[Repository]
```

## 3. System Names Used in Requirements

EARS requirements below refer to these system names:

- **Client** — the static front-end
- **Write Service** — the serverless write/verification function
- **Repository** — the GitHub-hosted data store
- **System** — used when a requirement applies across components

## 4. Functional Requirements (EARS)

### 4.1 Authentication

- **AUTH-1** (Ubiquitous): The Client shall require Google Sign-In before allowing signal
  submission, driver proposal, or report submission.
- **AUTH-2** (Ubiquitous): The Client shall allow browsing of existing signals and drivers
  without requiring sign-in.
- **AUTH-3** (Event-driven): When a user completes Google Sign-In, the Client shall attach
  the resulting Google ID token to any subsequent write request sent to the Write Service.
- **AUTH-4** (Event-driven): When the Write Service receives a write request, the Write
  Service shall verify the ID token's hosted-domain (`hd`) claim against the approved
  Maricopa Workspace domain before processing the request.
- **AUTH-5** (Unwanted behavior): If the ID token's hosted-domain claim does not match the
  approved Maricopa Workspace domain, then the Write Service shall reject the request and
  return an authorization error to the Client.
- **AUTH-6** (Unwanted behavior): If the ID token is missing, expired, or fails verification,
  then the Write Service shall reject the request without committing any change.

### 4.2 Signal Submission

- **SUB-1** (Ubiquitous): The Client shall require a Title, a What description, and a Source
  for every signal submission.
- **SUB-2** (Ubiquitous): The Client shall treat So What and Related Drivers as optional
  fields on signal submission.
- **SUB-3** (Ubiquitous): The Client shall require exactly one primary Category tag,
  selected from the approved category list, for every signal submission.
- **SUB-4** (Unwanted behavior): If a signal submission is missing Title, What, Source, or
  Category, then the Client shall block submission and indicate which fields are missing.
- **SUB-5** (Event-driven): When a signal submission passes client-side validation, the
  Client shall send the submission and the signer's ID token to the Write Service.
- **SUB-6** (Event-driven): When the Write Service receives an authenticated, schema-valid
  signal submission, the Write Service shall append a new record to `signals.json` in the
  Repository and commit the change.
- **SUB-7** (Event-driven): When a signal is successfully committed, the Write Service shall
  return a success confirmation to the Client.
- **SUB-8** (Ubiquitous): The System shall publish a submitted signal without requiring
  pre-approval.
- **SUB-9** (Ubiquitous): The Write Service shall record the submitter's name, Maricopa
  college/role (if available from the Google profile), and a UTC timestamp on every signal,
  unless anonymous posting was selected.
- **SUB-10** (Ubiquitous): The Write Service shall assign a unique, immutable ID to every
  new signal record at creation time.

### 4.3 Anonymous Posting

- **ANON-1** (Ubiquitous): The Client shall display a "Post anonymously" toggle on every
  signal submission form.
- **ANON-2** (Optional feature): Where "Post anonymously" is enabled, the Client shall set
  the submitter name field to `"Anonymous"` before sending the submission.
- **ANON-3** (Optional feature): Where "Post anonymously" is enabled, the Client shall omit
  the submitter's college and role fields from the submission.
- **ANON-4** (Ubiquitous): The Write Service shall store whichever attribution state
  (named or anonymous) the Client submitted, without inferring or backfilling identity
  from the ID token used for authentication.

### 4.4 Browsing & Filtering

- **BROWSE-1** (Ubiquitous): The Client shall display all signals from `signals.json` in a
  browsable list.
- **BROWSE-2** (Ubiquitous): The Client shall allow filtering of the signal list by Category,
  Related Driver, College, and date range.
- **BROWSE-3** (Ubiquitous): The Client shall support free-text search across signal Title
  and What fields.
- **BROWSE-4** (Event-driven): When a user selects a signal from the list, the Client shall
  display that signal's full detail, including all populated fields and linked driver names.
- **BROWSE-5** (Ubiquitous): The Client shall display the full list of Approved drivers from
  `drivers.json`, browsable independently of any specific signal.

### 4.5 Relevance Rating (Phase 1: display-only placeholder)

- **RATE-1** (Ubiquitous): The Client shall display a star-based relevance rating control on
  every signal detail view.
- **RATE-2** (Ubiquitous): The Client shall render the relevance rating control in a visually
  disabled state that does not accept user interaction.
- **RATE-3** (Ubiquitous): The System shall not persist, transmit, or process any relevance
  rating input in Phase 1.

### 4.6 Driver Library

- **DRV-1** (Ubiquitous): The Client shall only offer drivers with status `Approved` as
  selectable options in the Related Drivers field during signal submission.
- **DRV-2** (Event-driven): When a user proposes a new driver, the Client shall send the
  proposed name, description, and optional STEEP category (plus the signer's ID token) to
  the Write Service.
- **DRV-3** (Event-driven): When the Write Service receives an authenticated, schema-valid
  driver proposal, the Write Service shall append it to `driver-proposals.json` with status
  `Proposed`.
- **DRV-4** (Ubiquitous): The System shall exclude drivers with status `Proposed` from the
  public driver library and from the Related Drivers selection list.
- **DRV-5** (Event-driven): When the maintainer approves a Proposed driver during batch
  review, the Write Service shall move its record from `driver-proposals.json` to
  `drivers.json` with status set to `Approved`.

### 4.7 Reporting (abuse/spam only — distinct from rating)

- **REPORT-1** (Ubiquitous): The Client shall provide a "Report this signal" action on every
  signal detail view, visually and functionally separate from the relevance rating control.
- **REPORT-2** (Ubiquitous): The Client shall require a reason to be selected or entered
  before a report can be submitted.
- **REPORT-3** (Event-driven): When a user submits a report, the Client shall send the
  reported signal's ID, the reason, and the signer's ID token to the Write Service.
- **REPORT-4** (Event-driven): When the Write Service receives an authenticated,
  schema-valid report, the Write Service shall append it to `reports.json` with status
  `Pending`.
- **REPORT-5** (Ubiquitous): The System shall not remove, hide, or otherwise alter a
  reported signal automatically as a result of a report being filed.

### 4.8 Batch Review (maintainer-only, manual cadence)

- **REVIEW-1** (State-driven): While a driver proposal has status `Proposed`, the System
  shall keep it out of all public-facing views.
- **REVIEW-2** (State-driven): While a report has status `Pending`, the System shall retain
  the reported signal unchanged and visible.
- **REVIEW-3** (Event-driven): When the maintainer resolves a Pending report, the Write
  Service shall update its status to one of: `Resolved — no action` or `Resolved — signal
  removed`.
- **REVIEW-4** (Event-driven): When a report is resolved as `Resolved — signal removed`,
  the Write Service shall remove the corresponding record from `signals.json`.

### 4.9 Data Integrity

- **DATA-1** (Ubiquitous): The Repository shall store signals, approved drivers, proposed
  drivers, and reports as four separate JSON files.
- **DATA-2** (Event-driven): When the Write Service commits any change to a JSON data file,
  the Write Service shall validate the change against that file's schema before committing.
- **DATA-3** (Unwanted behavior): If a proposed write would produce invalid JSON or violate
  the file's schema, then the Write Service shall reject the write and shall not commit any
  change to the Repository.
- **DATA-4** (Ubiquitous): The System shall treat every signal and driver ID as unique and
  immutable once assigned.

## 5. Non-Functional Requirements (EARS)

- **NFR-1** (Ubiquitous): The Client shall be fully operable using keyboard navigation alone.
- **NFR-2** (Ubiquitous): The Write Service shall never transmit the Repository's write
  credential to the Client or to any client-side code.
- **NFR-3** (Ubiquitous): The System shall exclude the Phase 1 site from search engine
  indexing via `robots.txt` and a `noindex` meta tag on every page.
- **NFR-4** (Ubiquitous): The Client shall display a short privacy notice on the signal
  submission form describing what data is collected and how it is stored.
- **NFR-5** (State-driven): While the total number of signals is large enough to noticeably
  slow initial page load, the Client shall paginate or lazily load the signal list rather than
  fetching the entire dataset at once.

## 6. Data Schema

```jsonc
// signals.json — array of:
{
  "id": "sig_2026-09-01_001",
  "title": "string",
  "what": "string",
  "source": "string (URL or citation)",
  "soWhat": "string | null",
  "relatedDrivers": ["drv_001"],
  "category": "string (from categories.json)",
  "submitter": {
    "name": "string | \"Anonymous\"",
    "college": "string | null",
    "role": "string | null"
  },
  "anonymous": true,
  "timestamp": "ISO 8601 string"
}

// drivers.json — array of:
{
  "id": "drv_001",
  "name": "string",
  "description": "string",
  "steepCategory": "string | null",
  "status": "Approved",
  "linkedSignalIds": ["sig_2026-09-01_001"]
}

// driver-proposals.json — same shape as drivers.json, plus:
{
  "status": "Proposed",
  "proposedBy": "string",
  "proposedAt": "ISO 8601 string"
}

// reports.json — array of:
{
  "id": "rep_001",
  "signalId": "sig_2026-09-01_001",
  "reason": "string",
  "reportedBy": "string",
  "status": "Pending",
  "timestamp": "ISO 8601 string"
}

// categories.json — flat, maintainer-editable list, e.g.:
["Workforce", "Pedagogy", "Funding/Policy", "Student Life", "Technology", "Other"]
```

Keeping `categories.json` as its own file (rather than hard-coding categories in the app)
lets the taxonomy grow without a code change.

## 7. Explicitly Out of Scope for Phase 1

Listed here so Claude Code (or any implementer) doesn't drift into building these:

- Functional relevance rating (interaction, storage, or breakdown display) — display-only
  placeholder per §4.5
- AI clustering, AI-drafted "So what" text, or AI-suggested drivers
- Trend detection over time
- Admin-facing on-demand query/report tooling
- Student or external-org authentication
- AI-assisted moderation triage
- Any Phase 2 database/hosting migration work

## 8. Traceability

- Component rationale ties back to Design Spec §5 (open posting, real-name framing,
  placeholder-feature pattern) and §8 (sustainability/batch review).
- Field-level detail ties back to Functional Spec §2 (Data Model) and §3 (Core User Flows).
- This document is the authoritative source for **what to build in Phase 1** — where it
  conflicts with narrative description elsewhere, this document's EARS requirements govern.
