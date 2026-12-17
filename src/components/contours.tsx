import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { useColors } from '@/theme';

/** A quiet landscape along the lower edge of a dark card. Keep the sun clear of text. */
export function Contours() {
  const c = useColors();
  return (
    <View pointerEvents="none" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 94 }}>
      <Svg width="100%" height={94} viewBox="0 0 340 94" preserveAspectRatio="xMaxYMax meet" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Circle cx={279} cy={62} r={48} fill={c.win} opacity={0.08} />
        <Circle cx={279} cy={62} r={36} fill={c.win} opacity={0.16} />
        <Circle cx={279} cy={62} r={25} fill={c.win} />
      </Svg>
      <Svg style={{ position: 'absolute' }} width="100%" height={94} viewBox="0 0 340 94" preserveAspectRatio="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Path d="M0 80 C96 104 114 12 231 54 S302 30 340 41 V94 H0Z" fill={c.hero} />
        {Array.from({ length: 10 }, (_, i) => (
          <Path
            key={i}
            d={`M0 ${80 - i * 4} C96 104 114 ${12 + i * 12} 231 ${54 + i * 4} S302 ${30 + i * 7} 340 ${41 + i * 6}`}
            stroke={c.onHero}
            strokeWidth={1}
            opacity={0.34 - i * 0.024}
            fill="none"
          />
        ))}
      </Svg>
    </View>
  );
}
