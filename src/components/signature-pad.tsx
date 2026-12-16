import { useState } from 'react';
import { PanResponder, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { pending } from '@/content/app-strings';
import { radius, useColors } from '@/theme';

/**
 * Finger signature for 7.4. Reports the drawn path as an SVG path string.
 * To clear it, remount it with a new `key`.
 */
export function SignaturePad({ onChange }: { onChange: (path: string) => void }) {
  const c = useColors();
  const [path, setPath] = useState('');
  const [responder] = useState(() => {
    let d = '';
    const point = (cmd: 'M' | 'L', x: number, y: number) => {
      d = `${d} ${cmd}${x.toFixed(1)} ${y.toFixed(1)}`.trim();
      setPath(d);
    };
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => point('M', e.nativeEvent.locationX, e.nativeEvent.locationY),
      onPanResponderMove: (e) => point('L', e.nativeEvent.locationX, e.nativeEvent.locationY),
      onPanResponderRelease: () => onChange(d),
    });
  });

  return (
    <View
      {...responder.panHandlers}
      accessible
      accessibilityLabel={pending.a11y.signature}
      style={{ height: 160, borderRadius: radius.md, borderWidth: 2, borderStyle: 'dashed', borderColor: c.primary, backgroundColor: c.surface, overflow: 'hidden' }}
    >
      <Svg width="100%" height="100%">
        <Path d={path || 'M0 0'} stroke={c.text} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}
