# MindfulU: iPhone and App Store preparation

## Initial audit

**Existing foundation:** React 18, TypeScript, Vite 5, Tailwind 3, React Router, shadcn/Radix controls, Framer Motion, Recharts, and Lovable Cloud functions/database. This is a client-side website, with no existing Capacitor project or iOS assets.

**Structure:** `src/pages` contains 15 page types; `src/components` contains shared navigation and wellness tools; `src/hooks` and `src/lib` manage local data; `supabase/functions` contains AI recommendations, search analytics, and story moderation; `e2e` and nearby unit tests provide partial coverage.

**Preserve:** Home, Learn, Explore, Wellness, Resources, Support, FAQ, blogs, saved resources, breathing/grounding, journaling, mood tracking, dashboard history, videos, peer stories, and owner tools. Keep the current colors, logo, typography, content, dark mode, and public website.

**Accounts differ from the brief:** The current dashboard is usable without a student account. The sign-in page is for owners, not student registration. Do not enable student signup or move wellness records online as part of this conversion.

**Observed phone checks:** Home, Wellness, Dashboard, Resources, and Peer Support loaded at 375×812 without horizontal overflow or JavaScript page errors. This does not verify every interaction, iOS Safari, WKWebView, VoiceOver, keyboard behavior, or physical devices. Current header offsets are fixed, not safe-area-aware. Menu focus/height handling, journal icon labels, local save failures, date boundaries, and reduced motion need attention.

**Privacy/security findings:**
- Journals, mood records, saved items, and wellness interactions stay in localStorage; that is not encrypted storage and is separate from the installed app's storage.
- Peer stories go online and are reviewed before publication. Reporting, post-publication removal, complaint handling, and an appropriate blocking approach need work.
- AI recommendations send the concern text to a third-party AI service. “Nothing you type is saved” does not establish provider retention; disclosure and explicit permission are needed before sending.
- The basic security scan found no issues in its checks. The completed deeper scan found one issue: the public AI recommender can be repeatedly invoked to consume paid credits. Abuse/spending protection is a release gate; hosted signup configuration and vendor retention terms remain unverified.

## Recommended route

An **installable web app** is simpler, works from browsers on iPhone/Android, and avoids store submission, but does not meet this request for an Apple App Store listing.

Use **Capacitor** to reuse the existing React application inside an iOS app, with purposeful phone integrations. This avoids a rewrite, but requires a Mac, Xcode, Apple signing, and real-device testing outside Lovable. A wrapper alone does not establish compliance with Apple's minimum-functionality rule.

The native release should bundle the built website; a preview-server connection is for development only. Website deployment remains independent. Local data will not automatically transfer from Safari into the installed app.

## Prioritized implementation

### Stage 1 — Reliable iPhone experience and local wellness data
- Make shared navigation, crisis banner, dialogs, floating controls, and page spacing respect notches, home indicators, short screens, and landscape. Ensure the mobile menu is opaque, scrollable, keyboard-accessible, and closes predictably.
- Improve touch targets, field readability, keyboard scrolling, journal navigation labels, focus visibility, route focus, and reduced-motion behavior without replacing page layouts.
- Use resilient storage for journal, mood, and saved-resource operations. Show success only after a successful save; handle quota/denied access and invalid saved data. Use the student's local calendar for daily entries.
- Add private on-device wellness data export and explicit confirmed clearing; neither sends information online. Explain backup/access limitations without claiming encryption.
- Check breathing timing, journal save/delete/reload, mood persistence, dashboard history, resource saving, and video activation/fallbacks.

### Stage 2 — Capacitor preparation and useful native behavior
- Install Capacitor core, CLI (development dependency), iOS/Android platform packages, and the minimal plugins needed for native browser/share handling and optional local reminders. Initialize configuration and add separate development and bundled-release modes; do not ship the preview URL.
- Add native handoff for external resources, safe telephone/email/SMS behavior, a share sheet for public resources only, and opt-in local check-in reminders with neutral text and cancellation controls. These are native enhancements, not proof of Apple approval.
- Keep localStorage as the sole wellness persistence location, per the existing privacy requirement. Never silently substitute a cloud or secure-storage service.
- Bundle reviewed static tools and required fonts/assets for the installed app. Do not add a website service worker or claim that online videos, AI, or peer stories work offline.
- Prepare the existing Unravel mark as an opaque 1024px icon and launch-screen assets; preserve readable small-size branding.

### Stage 3 — Privacy, wellness safeguards, and peer-content safety
- Publish an accessible Privacy page and clear feature-specific notices distinguishing local wellness records, online stories, owner accounts, third-party videos, and AI concern text. Correct blanket promises only where inaccurate.
- Add affirmative, optional AI-sharing consent before any concern is sent; preserve ordinary browsing as a non-AI alternative. Confirm provider retention/training practices rather than inventing assurances.
- Add community rules, a report route, owner removal after publication, and a documented complaint process. Work out abuse prevention/blocking for anonymous submissions without falsely claiming that hiding a story blocks its author. This is a release gate if it cannot be implemented safely while preserving anonymity.
- Verify hosted owner-only access and database rules, add server-side abuse/spending protection for the public AI recommender, and keep private credentials server-side. Preserve account-free core resources; do not enable public student signup. Any abuse protection that stores new personal identifiers online needs a privacy review first.
- Assess account-deletion obligations based on the shipped account experience. Provide a real in-app deletion initiation flow if required; clearing local wellness data is not account deletion.
- Preserve educational framing, identify US-specific 988 guidance, and avoid diagnosis, treatment claims, or reliance on AI crisis detection as an emergency service.

### Stage 4 — Verification and submission materials
- Add focused tests for changed storage/date/consent rules and native-versus-web behavior. Exercise real workflows with realistic local records and approved owner access where needed, not just empty screens. Avoid publishing a fabricated student story.
- Check 320/375/390/430px layouts, landscape, dark mode, enlarged text, reduced motion, storage failures, offline/error states, and external-link behavior. Browser checks cannot substitute for real iPhone tests.
- Prepare draft app description, promotional text, support/privacy URLs, permission inventory, App Privacy data-flow worksheet, screenshot shot list, and reviewer instructions. Screenshots must ultimately reflect the actual iOS build.
- Complete a final readiness checklist with verified, unverified, and blocked items. Never label the app submitted, approved, or release-ready without evidence.

## Technical preparation

- Reuse current React routes and design tokens; isolate native behavior behind platform checks and retain website fallbacks.
- Initial development configuration: app ID `app.lovable.p21e29742a040497abb3b61622677afbf`, internal app name `calm-inner-light`, web directory `dist`, and optional preview connection `https://21e29742-a040-497a-bb3b-61622677afbf.lovableproject.com?forceHideBadge=true`. Use **MindfulU** as the user-facing iOS display/store name, subject to availability. Validate the bundle identifier in the owner's Apple account.
- Release configuration must omit the preview server and unnecessary cleartext transport. Inventory native SDK privacy manifests, required-reason APIs, tracking, ATS, permissions, and deployment target against the actual dependencies installed.
- Record structural rules in `AGENTS.md`; keep a lean roadmap and test coverage alongside existing tests.

## Outside Lovable / release gates

1. Connect/export the project to GitHub, download current code to a Mac, install dependencies, install a compatible Xcode, and enroll in the Apple Developer Program.
2. Add the iOS project locally, build the web assets, run `npx cap sync`, open Xcode, set the MindfulU display name, signing team, bundle identifier, icons, privacy manifests, launch screen, and any notification descriptions.
3. After every native-related update, pull the latest project first and run `npx cap sync` again. Build/archive in Xcode; never submit the preview-connected build.
4. Test real iPhones, VoiceOver, Dynamic Type/system appearance, keyboard/orientations, native reminders and sharing, reinstall/update behavior, and TestFlight. macOS/Xcode signing and native compilation cannot be verified here.
5. Confirm AI-provider handling, moderation operations, account-deletion applicability, privacy-policy accuracy, App Privacy answers, age-rating questionnaire, rights to content/assets, reviewer access, and availability of the MindfulU store name. Do not guess an age rating or declare “no data collected” from localStorage alone.
6. Upload through App Store Connect and submit only after remaining gates are resolved. Apple decides approval; none is guaranteed.

## References

- [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) — minimum functionality (4.2), user content (1.2), health (1.4), privacy and AI sharing (5.1).
- [App Privacy disclosures](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/)
- [Apple age-rating questionnaire](https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/)
- [Capacitor iOS guidance](https://capacitorjs.com/docs/ios)
- [Lovable native publishing guidance](https://docs.lovable.dev/features/publish#can-i-publish-my-project-as-a-native-ios-or-android-app-to-the-app-store-or-play-store)
- Please also read [Lovable's mobile-related community blog](https://lovable.dev/blog/supercharge-lovable-chrome-extension); it mentions Capacitor, but is not an iOS submission guide.
