import { useState } from 'react';
import { PanResponder, View } from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';

import { pending } from '@/content/app-strings';
import { shadows, useColors, useTypography } from '@/theme';

/**
 * Finger signature for 7.4. Reports the drawn path as an SVG path string.
 * To clear it, remount it with a new `key`.
 */
export function SignaturePad({ onChange }: { onChange: (path: string) => void }) {
  const { radius } = useTypography();
  const c = useColors();
  const [path, setPath] = useState('');
  const [responder] = useState(() => {
    // Strokes are smoothed through the midpoints of the touch samples (quadratic
    // curves), so the ink looks like a pen and not a polyline.
    let d = '';
    let last = { x: 0, y: 0 };
    const start = (x: number, y: number) => {
      d = `${d} M${x.toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)}`.trim();
      last = { x, y };
      setPath(d);
    };
    const move = (x: number, y: number) => {
      const mx = (last.x + x) / 2;
      const my = (last.y + y) / 2;
      d = `${d} Q${last.x.toFixed(1)} ${last.y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
      last = { x, y };
      setPath(d);
    };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => start(e.nativeEvent.locationX, e.nativeEvent.locationY),
      onPanResponderMove: (e) => move(e.nativeEvent.locationX, e.nativeEvent.locationY),
      onPanResponderRelease: () => onChange(d),
    });
  });

  return (
    <View
      {...responder.panHandlers}
      accessible
      accessibilityLabel={pending.a11y.signature}
      style={{ height: 176, borderRadius: radius.lg, borderCurve: 'continuous', borderWidth: 1.5, borderColor: path ? c.primary : c.border, backgroundColor: c.surface, overflow: 'hidden', boxShadow: shadows.card }}
    >
      <Svg width="100%" height="100%">
        <Line x1={20} x2="94%" y1={132} y2={132} stroke={c.border} strokeWidth={1.5} strokeDasharray="2 6" strokeLinecap="round" />
        <Path d={path || 'M0 0'} stroke={c.text} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}
