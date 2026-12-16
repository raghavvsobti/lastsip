/** 8-point spacing grid (4 for hairline nudges only). */
export const spacing = { xxs: 4, xs: 8, sm: 12, md: 16, lg: 24, xl: 32, xxl: 48 } as const;

export const radius = { sm: 12, md: 16, lg: 20, xl: 24, full: 999 } as const;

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
  display: { fontFamily: fonts.headingBold, fontSize: 40, lineHeight: 46 },
  title: { fontFamily: fonts.heading, fontSize: 30, lineHeight: 34, letterSpacing: -0.4 },
  heading: { fontFamily: fonts.heading, fontSize: 22, lineHeight: 27 },
  bigNumber: { fontFamily: fonts.headingBold, fontSize: 44, lineHeight: 50, fontVariant: ['tabular-nums'] as const },
  bodyLarge: { fontFamily: fonts.body, fontSize: 19, lineHeight: 28 },
  body: { fontFamily: fonts.body, fontSize: 17, lineHeight: 25 },
  bodyStrong: { fontFamily: fonts.bodySemi, fontSize: 17, lineHeight: 25 },
  callout: { fontFamily: fonts.body, fontSize: 16, lineHeight: 23 },
  label: { fontFamily: fonts.bodySemi, fontSize: 16, lineHeight: 22 },
  caption: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20 },
  button: { fontFamily: fonts.bodySemi, fontSize: 17, lineHeight: 22 },
} as const;

export const shadows = {
  card: '0 1px 2px rgba(23,48,46,0.06), 0 8px 24px rgba(23,48,46,0.07)',
  raised: '0 1px 2px rgba(23,48,46,0.08), 0 16px 40px rgba(23,48,46,0.12)',
  sos: '0 2px 4px rgba(120,30,20,0.18), 0 10px 24px rgba(120,30,20,0.22)',
} as const;

export const motion = { fast: 150, base: 250, slow: 400 } as const;
