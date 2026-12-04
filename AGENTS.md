# Architecture rules

- Keep the existing React/Vite web app; isolate Capacitor APIs behind platform checks with browser fallbacks so native preparation cannot break website deployment.
- Persist wellness, interaction, and consent preferences only in localStorage; use validated, failure-aware helpers and never report a save that failed. Peer stories are the sole online student-content exception.
- Use local calendar dates for daily wellness records; share the date helper across journaling, check-ins, and history.
- Native release builds bundle dist and omit the preview server; preview-server mode must be explicitly selected for local development.
- Keep owner authorization enforced in server functions; public core resources must not require visitor registration.
- Peer-story erasure uses an authenticated owner function with explicit confirmation and an ID-scoped hard delete; public roles have only SELECT/INSERT, while unpublishing remains a distinct status change.
- Issue anonymous author receipts through an atomic service-only submission RPC; keep only hashes and requests in a private cascading table, never URLs or public rows, to verify possession without student accounts. New peer-story submissions are paused at every layer (no public INSERT, submit-story returns 503, INSERT trigger refuses) so no client version can add stories; re-enable only by reversing all three.
- Paginate owner story queues with a validated composite timestamp/ID cursor and generation-guarded requests so every status and author-request queue is accessible without unbounded reads.
- Resource recommendations use a pure on-device catalog matcher, not a deployed AI endpoint, so concern text never leaves the device and recommendation requests cannot spend AI credits.
- Use the existing semantic design tokens and shared controls; safe-area layout measurements are shared CSS variables, not page-specific fixed guesses.
- Keep a document-wide no-referrer policy and platform-recognized capture/masking guards on the app root; do not represent these as disabling hosting analytics, server logs, or all future recording.
- Share wellness storage warnings and clearing scope through one copy module; clearing attempts and verifies only the four wellness keys and reports partial failure rather than success.
- Keep shared student-safety resources independent of keyword results; phrase matching never gates access to crisis links or authorizes peer publication.
- Count browser openings once per document using a validated, read-back-verified localStorage number shared across footer remounts; this prevents route changes from inflating the count and never implies unique people or site-wide totals.