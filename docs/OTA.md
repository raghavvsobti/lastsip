# Over-the-air updates (EAS Update)

`expo-updates` is installed and configured, but **off**. It turns on in a build only when that build is made with `EAS_PROJECT_ID` set.

What is already in place:

- `app.config.ts`: `runtimeVersion: { policy: 'fingerprint' }`; `updates.enabled` is `true` only when `EAS_PROJECT_ID` is set; `updates.url` is `https://u.expo.dev/<EAS_PROJECT_ID>`; `checkAutomatically: 'ON_LOAD'`; `fallbackToCacheTimeout: 0` (the app never waits for the network at start-up).
- `eas.json`: each build profile has a channel: `development`, `preview`, `production` (`development-simulator` uses `development`).
- `.github/workflows/eas-update.yml`: publishes on every push to `main`, but only when the repository variable `EAS_UPDATE_ENABLED` is `true`.

## How it works in one paragraph

A **build** has native code, a channel and a runtime version baked in. An **update** is a JS bundle plus assets for one platform and runtime version. A build gets an update only when the platform and runtime version match and the build's channel points at the branch the update was published to. With the `fingerprint` policy the runtime version is a hash of everything native (dependencies with native code, config plugins, app config that affects native projects). Change any of that and the fingerprint changes, so old builds simply stop receiving new updates instead of crashing.

## Turning it on: exact steps

1. Log in to Expo:

   ```bash
   npm i -g eas-cli
   eas login
   ```

2. Link the project (creates it on expo.dev and prints the project ID):

   ```bash
   eas init
   ```

   If `eas init` offers to write `extra.eas.projectId` into the app config, decline or undo that change: this project reads the ID from the `EAS_PROJECT_ID` environment variable. Put the ID in your local `.env` (`EAS_PROJECT_ID=...`), in the GitHub repository variable `EAS_PROJECT_ID`, and in EAS:

   ```bash
   eas env:create --name EAS_PROJECT_ID --value <id> --visibility plaintext \
     --environment production --environment preview --environment development
   ```

3. Configure updates:

   ```bash
   EAS_PROJECT_ID=<id> eas update:configure
   ```

   Review the diff. Because `app.config.ts` is dynamic, the CLI may print the values to add instead of editing the file. The URL, runtime version policy and channels are already set, so normally nothing else needs to change. Keep the existing channels in `eas.json`.

4. Make new builds. Installed builds made before this step have updates switched off and will never receive OTA updates:

   ```bash
   eas build --profile preview --platform all
   eas build --profile production --platform all
   ```

   (The GitHub `Android APK` workflow builds with local Gradle. It gets updates switched on only if you also pass `EAS_PROJECT_ID` to it as an env var; by default it stays an offline build.)

5. Check the channels exist and point at branches of the same name:

   ```bash
   eas channel:list
   eas channel:view production
   ```

   If a channel is missing: `eas channel:create preview`.

6. Publish an update (SDK 55 and later need `--environment`):

   ```bash
   # Test first on preview builds
   eas update --channel preview --environment preview --message "Fix typo on Day 3"

   # Then production
   eas update --channel production --environment production --message "Fix typo on Day 3"
   ```

   Release builds download the update in the background and apply it on the next cold start. When testing, fully close the app, reopen it, wait a few seconds, then close and reopen once more (up to two cold launches).

7. Optional, automatic publishing from GitHub: add the `EXPO_TOKEN` secret (expo.dev > Account settings > Access tokens), keep the `EAS_PROJECT_ID` variable, and set the repository variable `EAS_UPDATE_ENABLED` to `true`. From then on every push to `main` runs the checks and publishes to `production`. You can also run it by hand (Actions > EAS Update > Run workflow) and pick `preview`.

## Rollout and rollback

Roll out to a share of users first:

```bash
eas update --channel production --environment production --message "New SOS copy" --rollout-percentage 10
eas update:edit            # raise the percentage later, e.g. to 50, then 100
```

Roll back:

```bash
eas update:rollback        # interactive: republish the previous update, or roll back to the embedded build
# or, to republish a specific earlier update group:
eas update:republish --group <update-group-id>
```

To stop everyone getting updates from a branch quickly, point the channel at another branch: `eas channel:edit production --branch <safe-branch>`.

Always run `eas update --help` first; flags change between CLI versions.

## New store build or over-the-air?

| Change | How it ships |
|---|---|
| Copy changes in `content/full_scripts_v2.md` / `src/content/*` | OTA |
| Screens, styles, layout, rule logic in `src/logic` | OTA |
| Images and fonts that are imported in JS (posters, logos) | OTA |
| Video URLs (`EXPO_PUBLIC_VIDEO_BASE_URL`) or other `EXPO_PUBLIC_*` values | OTA (they are baked into the JS bundle at publish time; set them in the EAS environment) |
| Hosting a re-rendered video under the same file name | No release at all, just replace the file |
| Adding, removing or upgrading a package with native code (`npx expo install ...`) | New build |
| Expo SDK upgrade | New build |
| Config plugins, `app.config.ts` changes that affect native projects (permissions, icon, splash, notification icon, bundle ID, `updates` settings) | New build |
| App version shown in the stores, new permission prompts | New build |

The fingerprint policy enforces this: if a change needs a new build, the runtime version changes and existing installs ignore the update. Check before publishing with:

```bash
npx expo-updates fingerprint:generate --platform ios
```

and compare it with the runtime version of the installed build (shown on the update page on expo.dev).
