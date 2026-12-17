import type { ThemeId } from './colors';
import type { themeFonts } from './fonts';
import { useThemeId } from './selection';

export { themeFonts } from './fonts';

/** 8-point spacing grid (4 for hairline nudges only). */
export const spacing = { xxs: 4, xs: 8, sm: 12, md: 16, lg: 24, xl: 32, xxl: 48 } as const;

type Face = keyof typeof themeFonts;

function body(body: Face, bodyMedium: Face, bodySemi: Face, bodyBold: Face) {
  return { body, bodyMedium, bodySemi, bodyBold };
}

const inter = body('Inter_400Regular', 'Inter_500Medium', 'Inter_600SemiBold', 'Inter_700Bold');
const source = body('SourceSans3_400Regular', 'SourceSans3_500Medium', 'SourceSans3_600SemiBold', 'SourceSans3_700Bold');
const manrope = body('Manrope_400Regular', 'Manrope_500Medium', 'Manrope_600SemiBold', 'Manrope_700Bold');
const dmSans = body('DMSans_400Regular', 'DMSans_500Medium', 'DMSans_600SemiBold', 'DMSans_700Bold');

type Radii = Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', number>;

/** Build once so switching has no async font load and returns stable style references. */
function makeTypography(
  family: ReturnType<typeof body>,
  heading: Face,
  headingBold: Face,
  radii: Radii,
) {
  const fonts = { ...family, heading, headingBold };
  return {
    fonts,
    radius: { ...radii, full: 999 },
    type: {
      display: { fontFamily: fonts.headingBold, fontSize: 40, lineHeight: 50, letterSpacing: -0.8 },
      title: { fontFamily: fonts.headingBold, fontSize: 32, lineHeight: 40, letterSpacing: -0.75 },
      heading: { fontFamily: fonts.heading, fontSize: 22, lineHeight: 28, letterSpacing: -0.2 },
      bigNumber: { fontFamily: fonts.headingBold, fontSize: 44, lineHeight: 54, letterSpacing: -0.8, fontVariant: ['tabular-nums'] as const },
      bodyLarge: { fontFamily: fonts.body, fontSize: 19, lineHeight: 29 },
      body: { fontFamily: fonts.body, fontSize: 17, lineHeight: 25 },
      bodyStrong: { fontFamily: fonts.bodySemi, fontSize: 17, lineHeight: 24 },
      callout: { fontFamily: fonts.body, fontSize: 16, lineHeight: 23 },
      label: { fontFamily: fonts.bodySemi, fontSize: 16, lineHeight: 22 },
      caption: { fontFamily: fonts.bodyMedium, fontSize: 14, lineHeight: 19 },
      button: { fontFamily: fonts.bodySemi, fontSize: 17, lineHeight: 24 },
    },
  };
}

export const typography = {
  harbour: makeTypography(inter, 'Lora_600SemiBold', 'Lora_700Bold', {
    xs: 6, sm: 10, md: 15, lg: 18, xl: 24,
  }),
  sienna: makeTypography(source, 'Newsreader_500Medium', 'Newsreader_600SemiBold', {
    xs: 2, sm: 3, md: 4, lg: 6, xl: 12,
  }),
  nocturne: makeTypography(manrope, 'Manrope_600SemiBold', 'Manrope_700Bold', {
    xs: 10, sm: 15, md: 24, lg: 26, xl: 32,
  }),
  pulse: makeTypography(inter, 'BarlowCondensed_600SemiBold', 'BarlowCondensed_700Bold', {
    xs: 4, sm: 6, md: 10, lg: 12, xl: 18,
  }),
  bloom: makeTypography(inter, 'Nunito_800ExtraBold', 'Nunito_900Black', {
    xs: 12, sm: 18, md: 27, lg: 30, xl: 36,
  }),
  grove: makeTypography(dmSans, 'SpaceGrotesk_600SemiBold', 'SpaceGrotesk_700Bold', {
    xs: 8, sm: 14, md: 19, lg: 22, xl: 28,
  }),
} satisfies Record<ThemeId, ReturnType<typeof makeTypography>>;

export type TextVariant = keyof ReturnType<typeof makeTypography>['type'];

export function useTypography() {
  return typography[useThemeId()];
}

export const shadows = {
  card: '0 1px 1px rgba(23,48,46,0.04), 0 4px 14px rgba(23,48,46,0.06)',
  raised: '0 1px 2px rgba(23,48,46,0.06), 0 12px 32px rgba(23,48,46,0.12)',
  button: '0 1px 1px rgba(10,63,60,0.18), 0 6px 16px rgba(10,63,60,0.18)',
  sos: '0 2px 4px rgba(120,30,20,0.18), 0 10px 24px rgba(120,30,20,0.22)',
} as const;

export const motion = { press: 120, fast: 160, base: 260, slow: 400 } as const;

/** Strong ease-out for UI (expo-animation skill). */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
