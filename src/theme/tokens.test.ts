import { themes, type ThemeId } from './colors';
import { themeFonts, typography } from './tokens';

describe.each(Object.keys(themes) as ThemeId[])('%s typography', (id) => {
  const { fonts, type, radius } = typography[id];

  it('uses only faces bundled for offline use', () => {
    for (const face of Object.values(fonts)) {
      expect(themeFonts[face]).toBeDefined();
    }
  });

  it('keeps body copy and actions readable at default scale', () => {
    for (const style of [type.body, type.bodyLarge, type.bodyStrong, type.callout, type.label, type.button]) {
      expect(style.fontSize).toBeGreaterThanOrEqual(16);
      expect(style.lineHeight).toBeGreaterThanOrEqual(style.fontSize * 1.35);
    }
  });

  it('keeps the corner scale ordered', () => {
    const sizes = [radius.xs, radius.sm, radius.md, radius.lg, radius.xl, radius.full];
    expect(sizes).toEqual([...sizes].sort((a, b) => a - b));
  });
});
