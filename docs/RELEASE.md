# Releasing LastSip

This covers signed Android APKs from GitHub Actions, the Play Console upload, and iOS builds with EAS and App Store Connect. Steps marked **Owner** need the account holder; nothing here can be done from CI without them.

## 1. Android: signed APK from GitHub Actions (no EAS needed)

The `Android APK` workflow (`.github/workflows/android-apk.yml`) runs on every push to `main`, on `v*` tags and by hand (Actions > Android APK > Run workflow). It runs `expo prebuild`, then `./gradlew assembleRelease` for `arm64-v8a` only (change with the `abis` input or the `ANDROID_ABIS` repository variable, e.g. `arm64-v8a,x86_64` for emulators).

Without signing secrets the APK is signed with the **debug key** and the run shows a warning. That APK installs fine for testing but cannot go to the Play Store and cannot be updated by a properly signed one later.

### 1.1 Create the upload keystore (Owner, once)

Run this on your own machine (needs a JDK, e.g. Temurin 17). Keep the file and passwords in a password manager. If you lose them you cannot update the app with the same key.

```bash
keytool -genkeypair -v \
  -keystore lastsip-upload.jks \
  -storetype JKS \
  -alias lastsip-upload \
  -keyalg RSA -keysize 2048 -validity 10000
```

Use a strong password. You can use the same password for the keystore and the key.

### 1.2 Add the GitHub secrets (Owner, once)

GitHub > repository > Settings > Secrets and variables > Actions > **Secrets** > New repository secret:

| Secret | Value |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | Output of `base64 -w0 lastsip-upload.jks` (macOS: `base64 -i lastsip-upload.jks`) |
| `ANDROID_KEYSTORE_PASSWORD` | The keystore password |
| `ANDROID_KEY_ALIAS` | `lastsip-upload` (or the alias you chose) |
| `ANDROID_KEY_PASSWORD` | The key password (if empty, the keystore password is used) |

Never commit the `.jks` file. `.gitignore` already blocks `*.jks` and `*.keystore`.

The workflow decodes the keystore into the runner's temp folder, passes it to Gradle through `LASTSIP_UPLOAD_*` variables (read by `plugins/with-android-release.js`) and deletes it at the end.

### 1.3 Repository variables (optional)

Settings > Secrets and variables > Actions > **Variables**. These are public values baked into the app:

`EXPO_PUBLIC_VIDEO_BASE_URL`, `EXPO_PUBLIC_WHATSAPP_INVITE_URL`, `EXPO_PUBLIC_COACH_NAME`, `EXPO_PUBLIC_SHARE_URL`, `EXPO_PUBLIC_PRIVACY_URL`, `EXPO_PUBLIC_DEFAULT_EMERGENCY_NUMBER`, `ANDROID_ABIS`.

### 1.4 Get the APK

- Every run: Actions > the run > **Artifacts**.
- Tagged release: push a tag and the APK is attached to the GitHub Release.

```bash
git tag v1.0.0
git push origin v1.0.0
```

The file name shows the version, commit, ABIs and which key signed it, e.g. `lastsip-1.0.0-a1b2c3d-arm64-v8a-upload.apk`.

### 1.5 Why the build is fast

- npm cache (`actions/setup-node`), Gradle caches (`gradle/actions/setup-gradle`: wrapper, dependencies, build cache, configuration cache).
- The generated `android/` folder is cached by a hash of `package-lock.json`, `app.config.ts`, `plugins/` and `assets/images/`, so prebuild is skipped when none of them changed.
- Gradle runs with `--parallel --build-cache --configuration-cache` (configuration cache problems are reported as warnings, not failures).
- Only `arm64-v8a` is compiled by default (one native ABI instead of four).

## 2. Android: Play Console

The Play Store needs an **Android App Bundle (AAB)**, not an APK. Read [Google Play release preflight](GOOGLE_PLAY.md) first. The dedicated EAS Play profile is the supported store path; local output without verified release credentials is not upload-ready. Two ways to make one:

- EAS (recommended): `npx eas-cli@latest build --platform android --profile play` builds a signed AAB in the cloud. On the first run choose "Upload keystore" in `eas credentials` and give it the same `lastsip-upload.jks`, so EAS and GitHub sign with the same key.
- Local: `npx expo prebuild --platform android`, then `cd android && ./gradlew bundleRelease` with the four `LASTSIP_UPLOAD_*` variables set. The AAB is in `android/app/build/outputs/bundle/release/`.

**Owner steps in Play Console** (play.google.com/console):

1. Create a developer account (one-time fee) and verify your identity.
2. Create app: name "LastSip", default language, App, Free.
3. App integrity > App signing: keep **Play App Signing** on. Your `lastsip-upload.jks` becomes the *upload* key.
4. Fill in the store listing, content rating, target audience (18+ only), and the **Data safety** form. See docs/GOOGLE_PLAY.md; declarations must match the exact build and cloud sync includes health answers when enabled. Link the reviewed privacy policy.
5. Health apps: complete the Health apps declaration (Policy > App content). The app gives health information and is not a medical device; keep "LastSip does not replace a doctor" visible.
6. Testing > Internal testing > Create release > upload the AAB > add testers > roll out.
7. Promote to closed, open and production tracks when ready.

Optional automation: create a Google Cloud service account with Play Console access, download its JSON key (never commit it), and run `npx eas-cli@latest submit --platform android --profile production`. `eas.json` already submits to the `internal` track.

## 3. iOS with EAS

### 3.1 Owner, once

1. Apple Developer Program membership (developer.apple.com, yearly fee). An organisation account needs a D-U-N-S number.
2. Expo account (expo.dev). Then on your machine, in this repo:

   ```bash
   npm i -g eas-cli
   eas login
   eas init          # creates the EAS project and prints its ID
   ```

   `eas init` tries to write the project ID into the app config. This project reads it from the `EAS_PROJECT_ID` environment variable instead (so updates stay off until you want them), so put the ID in your `.env` and in the GitHub variable below rather than editing `app.config.ts`.
3. Create an access token: expo.dev > Account settings > Access tokens. Add it as the GitHub **secret** `EXPO_TOKEN`.
4. Add the GitHub **variable** `EAS_PROJECT_ID` with the ID from `eas init`. Also store it in EAS so the cloud builder sees it when it reads `app.config.ts`:

   ```bash
   eas env:create --name EAS_PROJECT_ID --value <id> --visibility plaintext \
     --environment production --environment preview --environment development
   ```

   Note: setting `EAS_PROJECT_ID` also turns on `expo-updates` in new builds (that is the switch described in docs/OTA.md).
5. First iOS build, interactively, so EAS can create the certificates and profiles with your Apple ID:

   ```bash
   EAS_PROJECT_ID=<id> eas build --platform ios --profile production
   ```

   Let EAS manage credentials (it logs in to your Apple account and creates the distribution certificate and provisioning profile). After that, CI builds run non-interactively.

### 3.2 Builds from GitHub

Actions > **iOS** > Run workflow:

- **EAS build** with a profile: `preview` (internal distribution; register test devices with `eas device:create`), `production` (App Store), `development` / `development-simulator` (dev client).
- **Simulator compile check**: runs `expo prebuild` and `xcodebuild` for the iOS Simulator on a macOS runner with code signing off. It needs no Apple or Expo account and proves the native project compiles.

### 3.3 App Store Connect (Owner)

1. appstoreconnect.apple.com > Apps > + > New App: platform iOS, name "LastSip", bundle ID `app.lastsip.mobile` (or your `IOS_BUNDLE_ID`), SKU of your choice.
2. Submit the build: `eas submit --platform ios --latest` (EAS asks for your Apple ID and the app's ASC ID once; you can then add `appleId` and `ascAppId` under `submit.production.ios` in `eas.json`).
3. TestFlight: add internal testers, then external testers (needs a short beta review).
4. App Privacy: declare health data as collected only if a backend is added later. v1 keeps everything on the device and has no tracking.
5. Age rating: answer the alcohol questions honestly; the app requires 18+.
6. Review notes: explain the safety check, that the app does not give medical treatment, and that it sends high-risk users to a doctor. Add the medical advisor's sign-off.
7. Submit for review.

## 4. Before the first public release

From the scope doc's "Must have before launch":

- The medical advisor reviews every source-tagged fact (35 items in `content/full_scripts_v3.md`) and sets the exact source links in `src/config/sources.ts`.
- Emergency numbers checked for every launch country in `src/config/countries.ts`; clinic and helpline lists added in `src/config/clinics.ts`.
- Privacy policy published and `EXPO_PUBLIC_PRIVACY_URL` set.
- Strings outside the approved copy reviewed (see docs/CONTENT.md).
- Lesson videos hosted and `EXPO_PUBLIC_VIDEO_BASE_URL` set (docs/VIDEOS.md).
