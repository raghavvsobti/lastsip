# LastSip

A 7-day quit-alcohol app for iOS and Android. Built with Expo SDK 58, React Native 0.88, TypeScript (strict) and Expo Router.

v1 is offline-first. Users sign in with Google. The app works fully offline and keeps its state on the phone (SQLite key-value store). When there is internet, the whole state is also saved to the user's account in Supabase so it comes back on a new phone (docs/AUTH.md). There are no analytics SDKs. The eight lesson videos play offline. Streaming from a configured host and opening external links are optional.

## What is in the app

- **Day 0**: age check (18+, nothing stored for under-18s, date of birth never stored), data consent, AUDIT-C, the 7-question safety check with routing to 0.4a ("Good news") or 0.4b ("See a doctor first"), your why, your numbers, emergency contact.
- **Days 1 to 7**: every screen type (video, read card, quiz, write-in, fact card, script player, day complete). The next day opens 12 hours after the last one is done. Day 7 stays closed for 0.4b users until "I have seen a doctor" and "Yes, I have a plan", and plays the no-drink versions of 7.1 and 7.3 for users on a doctor's medicine.
- **SOS**: craving script, then "How do you feel now?", 5-5-5 breathing (static circle with Reduce Motion), then "Talk to someone now". "I feel unwell" leads to the emergency screen with a `tel:` link to the local number (default 998).
- **After Day 7**: daily check-in, slip flow, Progress (days free, money saved, drinks not taken, goal bar), body healing timeline with countdowns, 13 badges, milestone screens, local notifications with Private notifications on by default, share cards with the app name off by default.
- **Tools, Community, Profile**: script recording in your own voice, evening plan, no line, sleep help, coach chat (stub service), book a call, WhatsApp join (opens only after the consent tick), delete all data.

## Marketing site

`site/` is a static page with no build step. On Vercel, import this repo and set Root Directory to `site`. three.js draws the rope (`site/js/rope.js`), CanvasKit (Skia) draws the wave and the glasses (`site/js/skia.js`). The download button turns on by itself when the repo has a `v*` release with an APK. Set a store link in `site/download.js` instead if you need one. The Day 1 film there is the no-drink cut, because anyone sees it before the safety check.

## Getting started

Requirements: Node 22, npm 10. For device builds: Android Studio (Android) or Xcode 16+ on a Mac (iOS).

```bash
npm ci
cp .env.example .env    # then fill in the values you have
npm start               # Metro bundler
```

### Run on a phone with Expo Go

`npm start`, then scan the QR code with the Expo Go app (Android) or the Camera app (iOS). Use a client with SDK 58 and Skia 2.14.0. Rebuild older development clients before installing this update. Expo Go shows its own icon, splash and permission texts, so use a development build to check those, the notification icon and release behaviour.

### Run a development build

A development build includes every native module and the dev menu.

```bash
# Local, needs Android Studio / Xcode
npx expo run:android
npx expo run:ios

# Or in the cloud with EAS (needs an Expo account, see docs/RELEASE.md)
npx eas-cli@latest build --profile development --platform android
npx eas-cli@latest build --profile development-simulator --platform ios
```

Then `npm start` and open the project from the development build.

## Scripts

| Script | What it does |
|---|---|
| `npm start` | Start Metro |
| `npm run typecheck` | `tsc --noEmit` (strict) |
| `npm run lint` | ESLint (`eslint-config-expo` + React Compiler rules), zero warnings allowed |
| `npm test` | Jest: rule logic, notification plan, config plugin, and the copy fidelity test |
| `npm run check` | typecheck + lint + tests (what CI runs) |
| `npm run export:android` / `npm run export:ios` | Bundle the JS for a platform (proves the bundle builds) |
| `node scripts/build-content.mjs` | Regenerate `src/content/generated/scripts.json` from the approved copy |
| `node scripts/compress-posters.mjs <folder>` | Compress video poster PNGs into `assets/posters/*.jpg` (needs ImageMagick) |

## Environment variables

All are optional and public (they end up in the JS bundle, so never put secrets in them). Copy `.env.example` to `.env` for local work. In CI they come from GitHub repository **variables** (not secrets).

| Variable | Used for |
|---|---|
| `EXPO_PUBLIC_VIDEO_BASE_URL` | Where the lesson videos are hosted. See [docs/VIDEOS.md](docs/VIDEOS.md). Without it, video steps play the bundled files. If streaming fails, the player retries locally. |
| `EXPO_PUBLIC_WHATSAPP_INVITE_URL` | Invite for Everyone. |
| `EXPO_PUBLIC_WHATSAPP_WOMEN_INVITE_URL`, `EXPO_PUBLIC_WHATSAPP_MEN_INVITE_URL` | Optional group-specific invites. Only configured groups appear. |
| `EXPO_PUBLIC_COACH_NAME` | Coach name shown until a backend assigns one (default `Maya`). |
| `EXPO_PUBLIC_SHARE_URL` | Link shared by "Share LastSip". |
| `EXPO_PUBLIC_PRIVACY_URL` | Privacy policy page. |
| `EXPO_PUBLIC_DEFAULT_EMERGENCY_NUMBER` | Emergency number for countries not in `src/config/countries.ts` (default `998`). |
| `EXPO_PUBLIC_DEV_TOOLS` | `true` turns on developer shortcuts: tap a locked day 5 times within 3 seconds to open it (skips the 12-hour wait and, for testing only, the Day 7 doctor lock), and tap the version label at the bottom of Profile 5 times for the developer panel (jump to a day, pass the wait, reset progress, clear onboarding, fake days free). On in the CI test APK and the `development`/`preview` EAS profiles, **off** in `production`. Must be off for store builds. |
| `EAS_PROJECT_ID` | Not public. Set it only when you turn on EAS Update ([docs/OTA.md](docs/OTA.md)). Updates stay off while it is empty. |
| `IOS_BUNDLE_ID`, `ANDROID_PACKAGE` | Override the app identifiers (default `app.lastsip.mobile`). |

## Folder layout

```
app.config.ts            App config (icons, splash, plugins, expo-updates, runtime version)
eas.json                 EAS build profiles: development, preview (APK), production
content/
  full_scripts_v3.md     The approved, word-for-word copy. Source of truth for every string.
plugins/
  with-android-release.js  Config plugin: release signing from secrets, debug-key fallback
scripts/                 Content generator and poster compressor
assets/
  images/                Icon, adaptive icon, splash, notification icon (rendered from brand SVGs)
  posters/               Compressed video posters
  videos/               Eight offline lessons, including both versions of 7.3
src/
  app/                   Expo Router routes only
    (tabs)/              Home, Progress, Community, Tools, Profile
    lesson/[day].tsx     Lesson runner for Days 0 to 7
    sos.tsx, unwell.tsx, emergency.tsx, check-in.tsx, slip.tsx, ...
  screens/               Screen bodies (Home, lesson steps)
  components/            Reusable UI (button, cards, video exercise, script player, breathing, share card, ...)
  content/               Typed copy modules (see docs/CONTENT.md)
  logic/                 Pure rule logic with colocated Jest tests
  services/              Notifications, recording, coach stub, calls
  store/                 Typed local store (expo-sqlite key-value)
  config/                Env, countries and emergency numbers, clinics, videos, source links
  theme/                 Design tokens (colours light/dark, spacing, type, radius, shadows)
.github/workflows/       CI, Android APK, iOS, EAS Update (disabled)
docs/                    RELEASE, OTA, VIDEOS, CONTENT
```

## Design

Choose Harbour, Sienna, Nocturne, Pulse, Bloom or Grove from the age screen or Profile. Themes include offline fonts, artwork and in-app logos. The [theme guide](docs/THEMES.md) describes how to maintain and test all six designs.

## Rules that are tested

`src/logic/*.test.ts` cover AUDIT-C scoring and routing, the age check, the 12-hour day opening rule, the Day 7 lock, the slip redo of Days 6 and 7, counters and slips, healing timeline unlocks after a slip, badges and milestones, money maths, check-in replies, script rotation, and the notification plan (including private notification text). `src/content/content-fidelity.test.ts` checks that every string in `src/content` appears word for word in the approved copy.

## CI/CD and releases

- `ci.yml`: typecheck, lint and tests on every PR and push to `main`.
- `android-apk.yml`: release APK with local Gradle on pushes to `main`, `v*` tags and manual runs. Artifact on every run; attached to the GitHub Release on `v*` tags.
- `ios.yml` (manual): EAS build for iOS, plus a simulator compile check on a macOS runner that needs no Apple account.
- `eas-update.yml`: publishes OTA updates, disabled until you set it up.

See [docs/RELEASE.md](docs/RELEASE.md) for signing keys, store uploads and the secrets to add, and [docs/OTA.md](docs/OTA.md) for over-the-air updates.

LastSip does not replace a doctor.
