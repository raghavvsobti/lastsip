import { isDarkTheme, themes, type Colors, type ThemeId } from './colors';

// Relative luminance of an opaque sRGB token.
function luminance(hex: string) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`Expected an opaque hex color: ${hex}`);
  const [r, g, b] = [1, 3, 5].map((start) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

describe.each(Object.keys(themes) as ThemeId[])('%s colors', (id) => {
  const c: Colors = themes[id];

  it('uses the right system bar icon contrast', () => {
    expect(contrast(c.background, isDarkTheme(id) ? '#FFFFFF' : '#000000')).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps text, links, emergency notices and button states at 4.5:1 or better', () => {
    const failures: string[] = [];
    function check(surface: keyof Colors, ...tokens: (keyof Colors)[]) {
      for (const token of tokens) {
        const ratio = contrast(c[surface], c[token]);
        if (ratio < 4.5) failures.push(`${token} on ${surface}: ${ratio.toFixed(2)}`);
      }
    }

    for (const surface of ['background', 'surface', 'surfaceSunk', 'primaryTint', 'winSoft', 'sosSoft'] as const) {
      check(surface, 'text', 'textSoft', 'textMuted', 'primary', 'sos', 'winIcon');
    }
    check('primary', 'onPrimary');
    check('primaryPressed', 'onPrimary');
    check('primaryTint', 'onPrimaryTint');
    check('winSoft', 'onWinSoft');
    check('winIcon', 'onPrimary');
    check('sos', 'onSos');
    check('sosPressed', 'onSos');
    check('sosSoft', 'onSosSoft');
    check('hero', 'win', 'onHero');
    expect(failures).toEqual([]);
  });
});
