# MindfulU iOS preparation

## Anonymous peer-story protections — awaiting approval
- [ ] Review owner sign-in disclosure, anonymous removal verification, queue pagination and direct submission validation; present a plan.
- [ ] After approval, implement and test author removal, complete owner queues and server-side checks without publishing or changing hosting settings.
- [ ] Report exact changes, authorization tests and limitations; recommend abuse prevention and seek confirmation before any ad-hoc rate limit.

## Final Steps 1–6 regression audit — October 30, 2026
- [x] Inspect all six steps and verify student workflows, owner queues, disclosures, desktop/phone layouts and live permissions without publishing or modifying online stories.
- [x] Run all 45 unit tests and 15 browser tests (five analytics tests require an authenticated owner test session); complete basic and deep security scans.
- [x] Record published release identity before/after and deliver the final report with provider/policy limitations.
- [ ] Verification blocker: a fresh production build result is unavailable from the automatic harness; manual builds are prohibited in this environment.
- [ ] Verification blocker: fresh story submission/approval/hard-delete lifecycle needs isolated test data; preview and published website share the online story service.

## Step 5 student safety
- [x] Review crisis resources, keyword limitations, moderation and age safeguards.
- [x] Clarify non-monitoring and educational limits; keep crisis resources accessible in preview only.
- [x] Test and report exact notices, files and safety gaps; 16 unit and six browser tests passed.

## Shared-device privacy
- [x] Inspect storage/clearing and clarify journal, mood, Dashboard, FAQ and Privacy notices.
- [x] Verify all four wellness categories cleared and unrelated browser data preserved; 17 unit and five browser tests passed.
- [x] Deliver exact notices, changed files, results and remaining limitations in Step 4 report.

## Analytics and tracking review
- [x] Inspect published scripts, requests, storage, cookies, and interaction/replay behavior.
- [x] Apply referrer, capture/masking and video-permission minimization; update verified privacy disclosures.
- [x] Verify seven browser tests and deliver processor/retention confirmation report.
- [ ] Owner action: disable Visitor analytics in Project Settings; no supported agent setting tool available. Confirm both collection endpoints stop afterward.
- [ ] Publish new disclosures/safeguards when requested; current changes are preview-only.

## Peer-story deletion
- [x] Tighten public grants while preserving approved reads and pending submissions.
- [x] Add distinct owner unpublish/delete actions, rejected queue, confirmation, and retention disclosures.
- [x] Verify owner deletion end-to-end and denied public modifications with fictional stories; privileged database count confirmed zero remaining test rows.

## Local recommendations
- [x] Align recommendation FAQ/Privacy wording and remove obsolete references.
- [x] Publish and verify public offline recommendations, identical FAQ/Privacy disclosures, unsaved input, and phone results.
- [x] Replace AI recommendations with local library matching and test privacy and relevance (13 unit tests plus live-browser offline and phone checks).
- [x] Remove the paid recommendation endpoint (confirmed 404) and update privacy and iOS disclosures.

- [x] Audit the existing experience, privacy, security, and Apple submission requirements; present the plan for approval.
- [x] After approval, incrementally prepare Capacitor and improve iPhone usability while preserving the website.
- [x] Verify existing wellness flows and phone layouts; prepare privacy and submission materials.
- [ ] External: configure signing and Xcode, test on real iPhones/TestFlight, complete App Store disclosures and submission.