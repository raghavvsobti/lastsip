This is an Expo (SDK 58) / Expo Router app. Read `README.md` and `docs/CONTENT.md` first.

- Install packages with `npx expo install <pkg>`.
- Every user-facing string comes from `content/full_scripts_v3.md` via `src/content/*`. Never paraphrase copy.
- Rule logic lives in `src/logic/*` with colocated Jest tests.
- Before finishing: `npm run check` (typecheck, lint, tests).

## Six-theme contract

Every UI change ships for Harbour, Sienna, Nocturne, Pulse, Bloom and Grove on Android and iOS. Read docs/THEMES.md before changing screens, media, controls or navigation. Keep one shared flow and test all six themes. Never fork health guidance, consent, locks or progress logic by theme. Keep this contract in the repo for future collaborators.
