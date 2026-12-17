import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { useColors } from '@/theme';

/** Badge medal from the canvas: apricot ring, teal centre, rising sun. Locked badges are grey with a lock. */
export function BadgeArt({ earned, size = 64 }: { earned: boolean; size?: number }) {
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
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Circle cx={18} cy={18} r={18} fill={c.win} />
      <Circle cx={18} cy={18} r={14.4} fill={c.hero} />
      <Circle cx={18} cy={18} r={16.2} fill="none" stroke={c.hero} strokeOpacity={0.5} strokeWidth={0.8} strokeDasharray={[0.5, 1.62]} />
      <Path d="M18 7v2 M10 10l1.6 1.6 M26 10l-1.6 1.6" stroke={c.win} strokeWidth={1.2} strokeLinecap="round" />
      <Path d="M10.8 20.16 a7.2 7.2 0 0 1 14.4 0 Z" fill="#F7C99A" />
      <Path d="M7.92 20.16 h20.16" stroke={c.onHero} strokeWidth={1.5} strokeLinecap="round" />
      <Path d="M11.88 24.12 h12.24" stroke={c.onHero} strokeWidth={1.5} strokeLinecap="round" opacity={0.5} />
    </Svg>
  );
}
