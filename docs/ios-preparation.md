# MindfulU iOS handoff and release gates

## Current status

The existing website is preserved. Capacitor 8.6 and native browser, share and local-notification plugins are installed, but an iOS application has **not** been compiled, signed, submitted, approved, or validated on a real iPhone. No native platform directory is checked in yet. Prepare it locally on a Mac.

Implemented web improvements: measured crisis-banner/navigation offsets, safe-area spacing, opaque scrollable phone menu with keyboard handling, readable mobile inputs, bundled fonts, reduced-motion integration, local calendar dates, validated/failure-aware wellness saves, journal labels, public-resource sharing, local export/confirmed clearing, Privacy page, on-device resource matching without transmitting concern text, online-story permission, reporting by email, local story hiding, and owner withdrawal of published stories.

Native reminders and native browser/share behavior are coded behind platform checks. They are **not verified on iOS**. JSON download exports were verified in Chromium; WKWebView file-export behavior remains a release gate. Phone location lookup needs WKWebView/device permission testing. No new camera, microphone, tracking, background modes, cloud wellness syncing, or student signup was added.

## Local tools and commands

1. Export/connect the project to GitHub and download the latest code to your Mac. Install Node **22 or newer** (the installed Capacitor CLI requires it), and an Xcode version supported by Capacitor 8 and Apple's current upload requirements. Enroll in the Apple Developer Program.
2. Install dependencies and create iOS locally:

```sh
npm install
npx cap add ios
npm run build
npx cap sync ios
npx cap open ios
```

The core package currently declares iOS 15.0 as its minimum deployment target; verify all plugins and your intended device support in Xcode. Do not infer compatibility solely from that value.

3. In Xcode set display name **MindfulU**, your signing team, capabilities and provisioning. Initial bundle identifier: `app.lovable.p21e29742a040497abb3b61622677afbf`; validate ownership/availability with your Apple account. Internal Capacitor appName is `calm-inner-light`; it is not the final App Store display name.
4. Default `capacitor.config.ts` uses bundled `dist` and no remote server. To try live preview **only in development**, explicitly use:

```sh
CAPACITOR_LIVE_RELOAD=true npx cap sync ios
```

Before any archive, unset the flag, build again, sync again, and inspect the generated `ios/App/App/capacitor.config.json`: it must not contain the preview URL or `cleartext: true`. Do not archive a development-connected app.
5. After any native-related update, first pull the latest repository code, install changed dependencies, rebuild, then run `npx cap sync`. Open Xcode to run on a simulator/physical device; archive/distribute to TestFlight only after signing is configured.

## Assets

`resources/app-icon.png` is an opaque 1024×1024 rendition of the existing Unravel symbol. `resources/launch-screen.png` provides a centered static brand mark on the current cream background. They are source assets, **not installed Xcode assets**. Inspect them at small sizes and import into the appropriate Xcode asset catalogs. Configure a static launch storyboard/image with safe-area constraints, including dark-appearance behavior. Do not stretch the logo or treat a tall launch image as a universal storyboard. Final screenshots must come from the actual iOS build.

## Privacy and permission inventory

| Flow | Data / destination | Preparation / remaining checks |
| --- | --- | --- |
| Journal, mood, bookmarks, local usage | localStorage only | Not encrypted or synced; Safari and app stores differ. Test update/reinstall/backup behavior. Export contains sensitive text. |
| Peer stories | Online text/topic/time/status; public after approval | No student identity collected by the story form. Email reports reveal sender email. Confirm actual retention/removal policy and operator handling. |
| Resource recommendation | Concern matched against bundled library on device | No concern transmission or persistence; no AI service. Opening suggested external resources contacts their providers. |
| Owner sign-in | Online owner email/session credentials | No student registration added. Hosted signup settings and full owner deletion workflow remain unverified. |
| Videos / images / links | YouTube/Google and external providers | Inline player uses privacy-enhanced domain and playsinline; verify playback, fullscreen, error states and third-party practices. |
| Local reminders | Neutral local notification, selected time stored locally | Permission requested only on enabling. Test grant, denial, update, cancel, timezones, restart and disabled system notifications. |
| Campus location | Existing browser geolocation lookup | Audit source/network flow; configure an accurate `NSLocationWhenInUseUsageDescription` only if iOS feature needs it. Never request location at launch. Verify denial fallback. |
| Browser/share | Opens chosen public links, native share sheet | No camera/microphone permission needed for these plugins. Do not share wellness records by default. |

Capacitor's core `PrivacyInfo.xcprivacy` currently declares empty accessed-API and collected-data arrays. That is **not** proof the finished app collects no data. Inspect the final archive, plugins and native usage for privacy manifests, required-reason APIs, SDK signatures, App Transport Security, tracking and data declarations. Do not fabricate reason codes or privacy labels. Verify all final permission descriptions against actual capabilities.

The Privacy page is an accurate interim disclosure of known flows and unknowns, not a completed legal/vendor review. Before submission, confirm vendor terms and operator practices, remove unresolved claims only after verification, and complete App Store Connect's App Privacy questionnaire for the app and third parties.

## Remaining release gates

- **Apple 4.2:** The installed app's breathing/journaling, bundled reviewed tools, optional local reminders, public-resource share sheet and native resource handoff must be demonstrated as useful mobile functionality. Apple decides whether this is sufficient; a wrapper is not automatically acceptable.
- **Apple 1.2 / peer content:** Pre-approval, email report, local hide and owner removal are implemented. Hiding a story is **not author blocking**. An abuse-author blocking approach compatible with anonymous submissions and minimal online data is unresolved. Owner response/removal procedures, harmful-content filtering and moderation operations need verification. Do not release while this remains unresolved.
- **Resource recommendations:** Replaced paid AI with public on-device topic matching and removed the paid endpoint. No account or payment is needed. Matching is not a crisis assessment; verify relevant catalog suggestions and safe fallback behavior.
- **Account deletion:** Owner-only sign-in is the present experience. An email deletion request is not verified account deletion. Determine Apple's applicability to the final app and implement/verify full in-app initiation and server-side deletion if required. Do not open student signup as a shortcut.
- **Health:** Keep education/support framing; validate dangerous-input and unmatched-topic handling, remove unsupported clinical claims only after content review, and clearly label US 988 guidance. Existing home statistics/health descriptions require source/evidence review before publication; no new clinical claims were added.
- **External:** Xcode compile/signing, physical iPhone tests, VoiceOver, Dynamic Type, keyboard/landscape, notification/browser/share/export/location checks, TestFlight, final assets/screenshots, privacy/vendor/legal review, content rights, age-rating questionnaire, store name availability, reviewer access and submission.

## Verification performed here

- Browser central flows: journal save/reload and day navigation, breathing start/pause, mood save/reload, inline-video activation/close, bookmarking and dashboard readback, JSON export, clear cancellation, storage-denied draft preservation, owner published-story list, and historical missing-AI-consent rejection (400), before that endpoint was removed.
- No real student stories were added or modified during verification.
- Home, Wellness, Dashboard, Resources, Peer Support and Privacy checked at 320, 375, 390, 430px, 844×390 landscape and 1280×1800 desktop without horizontal overflow. No JavaScript page errors in that run. Dark mode checked separately.
- Hosted story policies inspected: public SELECT only for approved stories; public INSERT requires pending with no reviewed timestamp. Full database/grant/settings coverage is not established by these two policies alone.
- Unit and phone-regression test results are recorded in the task summary; native tests remain outstanding.
- October 30 local-recommendation update: 13 focused unit tests passed; Python Playwright verified public offline recommendations, crisis prompt, concern clearing on reload, updated Privacy, and phone fit without page errors. The retired recommendation endpoint returned 404. The JS phone-regression runner could not launch because its expected Chromium version is absent; the live-browser checks used the available Python Playwright browser instead.

## Store copy drafts (not submitted)

**Name:** MindfulU (availability unverified)

**Subtitle:** Student wellness, one day at a time (trim to App Store field limit; currently 35 characters and too long).

**Suggested compliant subtitle:** Student wellness & support

**Promotional text:** Take a moment for yourself with guided breathing, a private on-device journal, mood check-ins, and a library of student wellness resources.

**Description:** MindfulU brings everyday wellness support to high school and college students. Take a breathing or grounding break, reflect in your on-device journal, follow your mood history, and save helpful articles, books and podcasts. Core tools and resources are available without a student account. Optional on-device suggestions match your description without saving or sending it; anonymous peer stories are stored online and reviewed before publication. MindfulU offers educational support, not diagnosis, treatment or emergency care. Your journal, check-ins and bookmarks are not synced; protect your device and private exported copies. In the US, call or text 988 for crisis support.

**Screenshot shot list:** Home/navigation; breathing in progress; journal with clearly fictional sample text; populated mood-history dashboard; filtered resource library; Privacy/data controls; moderated peer stories only after UGC release gates are resolved. Use accurate iOS device captures, no private real entries or owner tokens.

**Reviewer notes:** Core wellness tools require no account. Owner sign-in is for moderation/search analytics, not student access. Explain local versus online storage, on-device recommendations and useful native flows. Supply a controlled review account only if required, without including passwords in this repository. Keep online services available during review.

**Support URL:** https://calm-inner-light.lovable.app/support

**Privacy URL:** https://calm-inner-light.lovable.app/privacy (new page exists in preview; update the published website before listing it in App Store Connect).

**Age rating:** Complete Apple's current questionnaire based on actual mental wellness/crisis topics, UGC and recommendation behavior. No age rating has been selected or verified.

## References

- https://developer.apple.com/app-store/review/guidelines/
- https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/
- https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating/
- https://capacitorjs.com/docs/ios
- Please read https://lovable.dev/blog/supercharge-lovable-chrome-extension for Lovable's related Capacitor community context; it is not a submission guide.