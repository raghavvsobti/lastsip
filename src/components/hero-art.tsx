import { Canvas, Circle, Group, LinearGradient, Path, RadialGradient, Rect, vec } from '@shopify/react-native-skia';
import { useState } from 'react';
import { useColorScheme, View } from 'react-native';

const glints = [
  [-49, 121, 82], [42, 121, 15], [-31, 125, 61], [-61, 126, 19], [-24, 129, 38],
  [23, 130, 16], [-37, 134, 56], [-12, 139, 39], [-46, 143, 24], [-15, 145, 30],
  [-25, 151, 42], [24, 152, 9], [-11, 159, 15], [-22, 164, 28], [3, 171, 14],
];

/** A panoramic shoreline. Anchor the horizon to the height so wide layouts reveal more coast. */
export function HeroArt({ height = 140 }: { height?: number }) {
  const night = useColorScheme() === 'dark';
  const [width, setWidth] = useState(0);
  const light = night ? '#DEFFF4' : '#FFF5CA';
  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
      style={{ height, width: '100%', backgroundColor: '#0A3F3C', overflow: 'hidden' }}
    >
      {width > 0 && (
        <Canvas style={{ flex: 1 }} colorSpace="srgb">
          <Group transform={[{ translateX: width / 2 }, { scale: height / 200 }]}>
            <Rect x={-1500} y={0} width={3000} height={200}>
              <LinearGradient start={vec(0, 0)} end={vec(0, 120)}
                colors={night ? ['#08252E', '#225666', '#8CC8BC'] : ['#568F91', '#BDD6BB', '#FFD299']} />
            </Rect>
            <Circle cx={24} cy={93} r={150}>
              <RadialGradient c={vec(24, 93)} r={150}
                colors={night ? ['#ADFFEA95', '#ADFFEA00'] : ['#FFAA62', '#FFCE8600']} />
            </Circle>
            {[56, 76, 99].map((r) => (
              <Circle key={r} cx={24} cy={93} r={r} style="stroke" strokeWidth={0.8} color={light} opacity={0.29} />
            ))}
            <Circle cx={24} cy={93} r={40} color={light} />
            <Path path="M-1500 0H-360Q-255 3 -161 80C-108 119 -86 64 -33 97Q10 118 44 104C77 95 80 73 116 83Q164 97 240 22L1500 0V129H-1500Z"
              color={night ? '#417D83' : '#96B6A4'} />
            <Path path="M-1500 0H-285C-206 12 -195 42 -136 60S-80 103 -7 118H-1500Z M1500 0H325Q186 22 129 86Q98 110 55 118H1500Z"
              color={night ? '#215462' : '#548983'} />
            <Rect x={-1500} y={117} width={3000} height={83}>
              <LinearGradient start={vec(0, 117)} end={vec(0, 200)}
                colors={[night ? '#6FAAA6' : '#A3CDC0', '#347D78', '#0A3F3C']} />
            </Rect>
            {glints.map(([x, y, length]) => (
              <Rect key={`${x}-${y}`} x={x + 24} y={y} width={length} height={1.6} color={light} opacity={(190 - y) / 75} />
            ))}
            <Path path="M-1500 0H-360Q-260 8 -207 74C-159 128 -159 103 -74 131L-203 134L-1500 200Z M1500 0H290C194 44 234 94 82 128L210 134L1500 200Z" color="#165955" />
            <Path path="M-1500 0H-420C-196 69 -276 122 -104 161L-153 163Q-38 173 12 201H-1500Z M1500 0H328Q256 101 143 147L205 148Q157 161 57 186L134 182L26 201H1500Z" color="#0A3F3C" />
            <Path path="M-102 42q7 -1 12 6q3 -8 11 -9 M-72 31q5 0 8 4q3 -5 8 -5 M-63 53q4 0 7 4q2 -4 6 -5"
              color={night ? light : '#164C49'} style="stroke" strokeWidth={1.8} strokeCap="round" />
          </Group>
        </Canvas>
      )}
    </View>
  );
}
