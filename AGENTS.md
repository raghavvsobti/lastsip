This is an Expo (SDK 58) / Expo Router app. Read `README.md` and `docs/CONTENT.md` first.

- Install packages with `npx expo install <pkg>`.
- Every user-facing string comes from `content/full_scripts_v3.md` via `src/content/*`. Never paraphrase copy.
- Rule logic lives in `src/logic/*` with colocated Jest tests.
- Before finishing: `npm run check` (typecheck, lint, tests).

## Six-theme contract

Every UI change ships for Harbour, Sienna, Nocturne, Pulse, Bloom and Grove on Android and iOS. Read docs/THEMES.md before changing screens, media, controls or navigation. Keep one shared flow and test all six themes. Never fork health guidance, consent, locks or progress logic by theme. Keep this contract in the repo for future collaborators.

## Website download links

The website must always offer the newest public build. `site/download.js` is the only place that holds download addresses.

- Every download button has `data-download="android"`. Never write an address with a version or build number into a page.
- The page looks up the newest `v*` release on GitHub at each visit. A new release needs no website change.
- A `v*` tag opens the app to everyone. Before the first one, finish "Before the first public release" in docs/RELEASE.md and set the repository variable `EXPO_PUBLIC_DEV_TOOLS` to `false`. Test builds have shortcuts that skip the day locks.
- Never link the website to a test build from the Actions tab.
- If you change the release tag or the APK file name, change `site/download.js` in the same commit.
- After a release, open the site and check that the button downloads the new build.
