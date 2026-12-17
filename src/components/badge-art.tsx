import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { useColors } from '@/theme';

import { ThemeArt, type ArtKey } from './theme-art';

export function BadgeArt({ earned, size = 64, artwork = 'award' }: { earned: boolean; size?: number; artwork?: ArtKey }) {
  const c = useColors();
  const s = size / 36;
  if (!earned) {
    return (
      <Svg width={size} height={size} viewBox="0 0 36 36" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Circle cx={18} cy={18} r={18} fill={c.surfaceSunk} />
        <Rect x={12.5} y={17} width={11} height={8} rx={1.5} fill="none" stroke={c.textMuted} strokeWidth={1.5 / s} />
        <Path d="M14.5 17v-2.5a3.5 3.5 0 0 1 7 0V17" fill="none" stroke={c.textMuted} strokeWidth={1.5 / s} />
      </Svg>
    );
  }
  return <ThemeArt name={artwork} style={{ height: size, width: size, borderRadius: size / 2 }} />;
}
