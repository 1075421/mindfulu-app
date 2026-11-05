# MindfulU iOS preparation

## Anonymous peer-story protections
- [x] Review and approve sign-in disclosures, private author receipts, pagination and submission validation.
- [x] Implement preview author requests and all owner queues; deploy additive service protections without publishing pages or changing hosting settings.
- [x] Verify real fictional submission → receipt → owner-confirmed deletion, isolated bulk pagination and public authorization checks; no live test rows remain.
- [x] Report behavior, tests and abuse-prevention limitations; no ad-hoc rate limit added.
- [ ] Release blocker: user chose to defer legacy INSERT and public ID restrictions until a later approved frontend release; staged SQL is in docs/peer-story-release-cutover.sql. Published old form still bypasses acknowledgement and receipt issuance, but cannot publish or modify stories.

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

## Founder page
- [x] Add `/about` "Meet the Team": founder Ekakshya Singh plus Abhiram Kasba, Chanasya Joshi and Akshay in their own words; navbar-linked, no footer link.
- [x] Verify content, non-clickable Instagram, and absence of nav/footer links with two browser tests; 61 unit tests pass.
- [ ] Publish when requested; the page is preview-only, and sitemap/SEO listing was skipped with the no-link request.

## Audience positioning — every student
- [x] Widen audience wording from "high school and college students" to every student (middle school, high school, college, university, graduate, trade school, apprenticeship, online, part-time, returning, homeschooled) across FAQ, Privacy, Home hero, Learn, Support, About, Community, campus and involvement sections, plus site metadata and llms.txt.
- [x] Add elementary school to the audience: FAQ "What is MindfulU?"/"Who is MindfulU for?" lists, a new "I'm in elementary school. Can I use MindfulU?" answer with guardian-help and no-identifying-details guidance, Privacy audience line, campus-section list, and the younger-student safety notice.
- [x] Verify with three browser tests (FAQ, Privacy, Home) and 61 unit tests; build OK.
- [ ] Publish when requested; these copy changes are preview-only.

## Audience positioning — anyone
- [x] Widen audience wording from "students" to "anyone" across site metadata (index.html, Index, Learn, Explore, Resources, Blog, Community, Peer Support, Support), Home hero, mission pillars, FAQ (What/Who/elementary/age), Privacy (audience + owner-account lines), Tools, Campus, Get Involved, Resource Hub, awareness copy, contact subject, safety notice, llms.txt and App Store copy.
- [x] Keep factual school references untouched: team members' own schools, campus service names, partner-organization descriptions, and blog article content.
- [x] Update the audience browser spec to assert the "anyone" phrasing and that the old "every student" phrasing is gone.
- [ ] Publish when requested; these copy changes are preview-only.

## Campus section text contrast
- [x] Darken campus-section body text from 4.05:1 to 5.19:1 on cream/card (light mode) via a section-scoped `--muted-foreground`; dark mode left at 7.84:1.
- [x] Un-fade the "Walk-in:" line (was `muted-foreground/70`) to full strength.
- [x] Darken the "Emergency" label to 6.97:1 in light mode and lighten it to 5.71:1 in dark mode (was 1.67:1); lighten the "Campus Support" badge to 6.91:1 in dark mode (was 3.94:1).
- [x] Strengthen the campus-photo scrim (was `from-foreground/50`, which inverted to a light wash in dark mode) so white names and subtitles stay readable in both modes.
- [x] Add `e2e/campus-contrast.spec.ts` asserting every campus-section text line clears 4.5:1 in light and dark; 2 new browser tests + 61 unit tests pass, build OK.
- [ ] Publish when requested; these changes are preview-only.
