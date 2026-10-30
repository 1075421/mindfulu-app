# Anonymous peer-story privacy and moderation protections

## Review findings
- Owner sign-in currently says it is only for Search Console and incorrectly implies wellness records are private on the device.
- Anonymous submission returns no author receipt. Public story cards expose database IDs, and emailed removal requests do not establish authorship.
- Each owner queue stops at 100 records.
- Live database rules allow public reads of approved stories and inserts of pending, unreviewed stories only. Public UPDATE and DELETE privileges are denied.
- The database validates trimmed story length (20–2,000 characters), topic and status. Email/phone screening and the online-storage acknowledgement currently occur only in the browser.

## Proposed changes after approval
### 1. Accurate owner sign-in disclosure
Update the sign-in page and description to explain that approved owners sign in for Search Console analytics **and peer-story moderation**. Reuse the shared-device explanation: wellness records are stored in browser/app storage, may be readable by someone using the same profile or device, and are not encrypted or password-protected by MindfulU. Owner sign-in does not lock these records.

### 2. Private author receipt and verified removal requests
- On successful submission, provide a cryptographically random private removal code with copy/download controls. Do not require a name, email or student account, and do not automatically save the code in browser storage.
- Store only a cryptographic hash of the code in an owner/service-only location, separate from publicly readable story rows. Never put the code or private story ID in public cards, URL parameters, analytics, email drafts or logs.
- Add an in-app author request form. A valid code verifies possession of the submission receipt and queues an unpublish or permanent-delete request for the owner. It does **not** give public visitors direct story-edit/delete permission.
- Owner confirmation remains required for permanent deletion. Handle repeated requests and deleted stories without revealing private story contents or whether an arbitrary code exists.
- Keep public reporting separate from author ownership verification. Replace exposed database IDs with a non-secret public reporting reference; this reference cannot authorize removal.
- Existing stories have no receipt and cannot retrospectively prove authorship. Keep manual owner review for legacy/lost-code requests without pretending that matching story text proves ownership.
- Explain that possession of a code is the verification method: anyone with it can request removal. Lost codes cannot be recovered anonymously. Backups, provider logs and third-party copies are not guaranteed erased.

### 3. Complete owner moderation queues
Add validated cursor pagination, ordered by submission time plus ID, for pending, approved and rejected queues. Provide load-more controls, loading/errors and reliable refresh after moderation actions. Preserve owner authorization and status-based publication policies. Every queue must allow access beyond 100 records without fetching an unbounded list.

### 4. Server-side submission checks
- Route new submissions through a controlled server function so receipt creation and pending story creation succeed together.
- Validate body size, trimmed length, allowed topic, online-storage acknowledgement and email/phone patterns on the server. Reinforce content validation at the database boundary for direct API attempts.
- Force pending status and an empty review time; reject attempts to supply approval status, review timestamps, private IDs or receipt hashes.
- Keep existing approved-only SELECT and pending-only INSERT policies, and deny direct public INSERT privileges once the controlled flow is in place. Public users retain approved-story reads but cannot bypass receipt creation or acknowledgement through the table API. No public UPDATE/DELETE access is added.
- Do not represent pattern checks or an acknowledgement as proof of age, legal consent, harmful-content screening or clinical safety.

### 5. Abuse prevention recommendation, not an unapproved limit
Lovable Cloud has no standard backend rate-limiting primitive. This phase will document the current gap and recommend a privacy-preserving approach; it will **not** add an ad-hoc rate limit without separate confirmation. Client cooldowns or limits tied to a new anonymous code are bypassable and will not be described as reliable spam prevention. Recommend provider-supported controls when available; any alternative must explain its additional data collection, retention and limitations before approval.

## Technical details
- Extend the existing React app and owner moderation function; add narrowly scoped submission/removal functions and private receipt/request storage with explicit grants and RLS. Keep wellness records local and avoid adding student profiles or registration.
- Receipt issuance must be atomic with story creation, with no plaintext-code storage. Private records must not be accessible through public queries, joins or errors; delete dependent author/request records when the active story is permanently deleted.
- Keep owner authorization server-side and existing manual retention: no automatic story expiry. Rate limiting remains explicitly absent unless separately approved.
- Shared preview and published pages use the same online story service. Approved server/database changes can affect both even without publishing frontend changes; report this clearly before applying them.

## Verification and report
- Unit/integration tests: correct vs incorrect receipt, a different story's receipt, malformed/replayed requests, private-field disclosure, lost-code behavior and owner-confirmed deletion.
- Pagination tests: more than 100 fixtures in **each** queue, equal timestamps, no missing/duplicate records, malformed cursor and unauthorized owner calls.
- Direct API tests: too short/long text, invalid topic, email/phone details, missing acknowledgement, injected approval/review fields and unauthorized table writes.
- Browser checks: submit → copy/download receipt → author request → owner review → unpublish/delete → absent from public and owner lists. Verify existing journal, mood and sign-in behavior remains intact.
- Use isolated fixtures for bulk tests; never add 100+ stories to the shared live service. Any approved live lifecycle test uses clearly fictional content and removes its test records afterward.
- Report changed files, exact notices/behavior, test results, authorization evidence, rate-limiting gaps and remaining limitations. Do not claim full security, legal compliance, verified author identity, guaranteed moderation response or immediate backup/log erasure.

## Approval boundary
This is a review and plan only. Wait for approval before application, database or function changes. Do not publish or change hosting settings. Ad-hoc rate limiting requires a separate explicit decision.