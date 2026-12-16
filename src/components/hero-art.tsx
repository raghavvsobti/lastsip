import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

/** Decorative header art for the Today card (from the canvas). */
export function HeroArt({ height = 140 }: { height?: number }) {
  return (
    <Svg width="100%" height={height} viewBox="0 0 342 156" preserveAspectRatio="xMidYMid slice" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Defs>
        <RadialGradient id="glow" cx="0.5" cy="0.45" r="0.5">
          <Stop offset="0" stopColor="#F7C99A" stopOpacity={0.75} />
          <Stop offset="1" stopColor="#F7C99A" stopOpacity={0} />
        </RadialGradient>
        <LinearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#14514D" />
          <Stop offset="1" stopColor="#0A3F3C" />
        </LinearGradient>
      </Defs>
      <Rect width={342} height={156} fill="url(#bg)" />
      <Ellipse cx={171} cy={72} rx={144} ry={66} fill="url(#glow)" />
      <Path d="M121 116 a50 50 0 0 1 100 0 Z" fill="#F0A35E" />
      <Path d="M90 116 h162" stroke="#FFFCF7" strokeWidth={4} strokeLinecap="round" />
      <Path d="M126 132 h90" stroke="#FFFCF7" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
      <Circle cx={62} cy={34} r={2.5} fill="#F7C99A" />
      <Circle cx={287} cy={47} r={3} fill="#F7C99A" />
      <Circle cx={260} cy={19} r={2} fill="#F7C99A" />
    </Svg>
  );
}
