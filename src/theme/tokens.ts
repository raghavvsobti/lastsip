/** 8-point spacing grid (4 for hairline nudges only). */
export const spacing = { xxs: 4, xs: 8, sm: 12, md: 16, lg: 24, xl: 32, xxl: 48 } as const;

export const radius = { xs: 8, sm: 12, md: 16, lg: 20, xl: 28, full: 999 } as const;

export const fonts = {
  heading: 'BricolageGrotesque_500Medium',
  headingBold: 'BricolageGrotesque_600SemiBold',
  body: 'Figtree_400Regular',
  bodyMedium: 'Figtree_500Medium',
  bodySemi: 'Figtree_600SemiBold',
  bodyBold: 'Figtree_700Bold',
} as const;

/** Text styles. Body text is 16+; every size scales with the user's text size setting. */
export const type = {
  display: { fontFamily: fonts.headingBold, fontSize: 40, lineHeight: 44, letterSpacing: -0.8 },
  title: { fontFamily: fonts.headingBold, fontSize: 32, lineHeight: 38, letterSpacing: -0.75 },
  heading: { fontFamily: fonts.heading, fontSize: 22, lineHeight: 28, letterSpacing: -0.2 },
  bigNumber: { fontFamily: fonts.headingBold, fontSize: 44, lineHeight: 48, letterSpacing: -0.8, fontVariant: ['tabular-nums'] as const },
  bodyLarge: { fontFamily: fonts.body, fontSize: 19, lineHeight: 29 },
  body: { fontFamily: fonts.body, fontSize: 17, lineHeight: 25 },
  bodyStrong: { fontFamily: fonts.bodySemi, fontSize: 17, lineHeight: 24 },
  callout: { fontFamily: fonts.body, fontSize: 16, lineHeight: 23 },
  label: { fontFamily: fonts.bodySemi, fontSize: 16, lineHeight: 22 },
  caption: { fontFamily: fonts.bodyMedium, fontSize: 14, lineHeight: 19 },
  button: { fontFamily: fonts.bodySemi, fontSize: 17, lineHeight: 22 },
} as const;

export const shadows = {
  card: '0 1px 1px rgba(23,48,46,0.04), 0 4px 14px rgba(23,48,46,0.06)',
  raised: '0 1px 2px rgba(23,48,46,0.06), 0 12px 32px rgba(23,48,46,0.12)',
  button: '0 1px 1px rgba(10,63,60,0.18), 0 6px 16px rgba(10,63,60,0.18)',
  sos: '0 2px 4px rgba(120,30,20,0.18), 0 10px 24px rgba(120,30,20,0.22)',
} as const;

export const motion = { press: 120, fast: 160, base: 260, slow: 400 } as const;

/** Strong ease-out for UI (expo-animation skill). */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const;
