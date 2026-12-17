import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { app } from '@/content';
import { spacing, themes, type ThemeId, useThemeId } from '@/theme';

import { Txt } from './text';

function Mark({ id, ink }: { id: ThemeId; ink: string }) {
  switch (id) {
    case 'harbour':
      return (
        <>
          <Circle cx={16} cy={16} r={16} fill={ink} />
          <Path d="M7 16a9 9 0 0 1 18 0" fill={themes.harbour.win} />
          <Path d="M4 18h24M7 21h18M11 24h10" stroke={themes.harbour.onPrimary} strokeWidth={1.5} />
        </>
      );
    case 'nocturne':
      return <Path fill={ink} d="M27 22A14 14 0 1 1 12 2a13 13 0 0 0 15 20ZM22 0Q22 10 31 11Q22 12 22 21Q21 12 12 11Q21 10 22 0" />;
    case 'sienna':
      return <Path fill="none" stroke={ink} strokeWidth={2} d="M2 30V15a14 14 0 0 1 28 0v15H2ZM7 29V15a9 9 0 0 1 18 0v14M12 29V15a4 4 0 0 1 8 0v14" />;
    case 'grove':
      return <Path fill={ink} d="M1 2Q16 2 16 17Q1 17 1 2M31 1Q31 16 17 16Q17 1 31 1M1 18Q16 18 16 31Q1 31 1 18M31 18Q31 31 17 31Q17 18 31 18" />;
    case 'bloom':
      return <Path fill={ink} d="M1 8a7 7 0 1 0 14 0a7 7 0 1 0-14 0M17 8a7 7 0 1 0 14 0a7 7 0 1 0-14 0M1 24a7 7 0 1 0 14 0a7 7 0 1 0-14 0M17 24a7 7 0 1 0 14 0a7 7 0 1 0-14 0" />;
    case 'pulse':
      return <Path fill={ink} d="M1 27 14 5h3L4 27ZM7 27 20 5h3L10 27ZM13 27 26 5h5L22 21h9l-4 6Z" />;
  }
}

export function ThemeLogo({ id, size, color }: { id: ThemeId; size: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Mark id={id} ink={color ?? themes[id].primary} />
    </Svg>
  );
}

export function ThemeWordmark() {
  const id = useThemeId();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs, flexShrink: 1 }}>
      <ThemeLogo id={id} size={30} />
      <Txt tone="primary" variant="title" maxFontSizeMultiplier={1.35} style={{ fontSize: 26, lineHeight: 34 }}>
        {app.brandName}
      </Txt>
    </View>
  );
}
