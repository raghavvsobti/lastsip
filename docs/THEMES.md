# LastSip appearance

The six designs are equal parts of the product. Build features once, then verify each design. The audience includes adults aged 35–65. Keep reading comfortable, actions clear and recovery language discreet.

| ID | Direction | Display and body | Home treatment |
| --- | --- | --- | --- |
| harbour | Warm ivory and deep teal | Lora and Inter | Coastal panorama |
| sienna | Terracotta and parchment | Newsreader and Source Sans 3 | Editorial photography |
| nocturne | Indigo and ice | Manrope | Night landscape |
| pulse | Charcoal and electric lime | Barlow Condensed and Inter | Progress dial |
| bloom | Blush and plum | Nunito and Inter | Floral illustration |
| grove | Mint and cobalt | Space Grotesk and DM Sans | Paired tiles |

Use the picker on the age screen or Profile. Without a saved preference the app follows system brightness, using Nocturne for dark and Harbour for light. Explicitly selecting a theme pins it, including when tapping the active default. Unrecognized saved IDs fall back to Harbour. Nocturne and Pulse are dark. The age screen can preview without writing. Consent saves the selection with local app state. Changing appearance must leave navigation, inputs, progress and safety gates intact. Deleting all data clears the selection.

## Implementation

- Use useColors() for semantic pairs, useTypography() for fonts, type and radius, and Txt for accessible text. Use useThemeId() only for theme-specific composition or art. Use isDarkTheme for native controls. Avoid fixed colors, hardcoded font names, module-scope styles that capture a selection, or a second appearance store.
- Keep the palette and typography records, ThemeLogo, ThemeArt, and pending picker names in sync. Include local static assets and font licenses. No network access is needed to switch. The in-app logo changes, the installed launcher icon is shared.
- Keep health, safety and program copy in the approved content system. Theme-specific layout must never hide instructions or change the set of actions.

## Review before merge

1. Run npm run check and both platform exports. Extend the parameterized tests for new layout variants and contrast pairs.
2. On Android and iOS, exercise the affected flow in all six designs. Check small screens, enlarged text, screen reader labels, reduced motion, loading and errors. Check pressed, disabled and selected controls, SOS, native dialogs and system bars on both bright and dark device settings.
3. Switch in Profile, restart offline, confirm persistence and unchanged progress, then delete data and confirm the default. Verify a pre-consent preview leaves storage empty. Record actual coverage and gaps in the PR.

## Artwork

See [image credits](../assets/themes/CREDITS.md). Reserve the wide home, wave and start assets for full-width image slots. Keep the smaller square assets for badges and icons.
