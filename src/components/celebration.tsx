import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { Art } from '@/illustrations';
import { EASE_OUT, spacing, useColors } from '@/theme';

import { BadgeArt } from './badge-art';
import { Txt } from './text';

const ease = Easing.bezier(...EASE_OUT);

/**
 * The rare-tier moment for a finished day, a badge or a milestone: the canvas
 * celebration rings, a soft apricot glow opening behind the medal, and the medal
 * settling in. Reduce Motion shows the final frame with no movement.
 */
export function CelebrationMoment({ label, size = 120 }: { label?: string; size?: number }) {
  const c = useColors();
  const reduce = useReducedMotion();
  const glow = useSharedValue(reduce ? 1 : 0);
  const medal = useSharedValue(reduce ? 1 : 0);

  useEffect(() => {
    if (reduce) return;
    glow.set(withTiming(1, { duration: 900, easing: ease }));
    medal.set(withDelay(120, withTiming(1, { duration: 520, easing: ease })));
  }, [reduce, glow, medal]);

  const glowStyle = useAnimatedStyle(() => ({ opacity: glow.get() * 0.9, transform: [{ scale: 0.6 + glow.get() * 0.4 }] }));
  const medalStyle = useAnimatedStyle(() => ({ opacity: medal.get(), transform: [{ scale: 0.92 + medal.get() * 0.08 }, { translateY: (1 - medal.get()) * 8 }] }));

  return (
    <View style={{ alignItems: 'center', gap: spacing.sm, marginHorizontal: -spacing.lg }}>
      <View style={{ width: '100%', height: size + 120, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <View style={{ position: 'absolute', inset: 0, opacity: 0.9 }}>
          <Art name="celebration" style={{ height: '100%' }} />
        </View>
        <Animated.View
          style={[
            { position: 'absolute', width: size * 2, height: size * 2, borderRadius: size, backgroundColor: c.win, opacity: 0.25, filter: [{ blur: 40 }] } as object,
            glowStyle,
          ]}
        />
        <Animated.View style={medalStyle}>
          <BadgeArt earned size={size} />
        </Animated.View>
      </View>
      {label ? (
        <Txt variant="heading" style={{ color: c.text, textAlign: 'center', paddingHorizontal: spacing.lg }}>
          {label}
        </Txt>
      ) : null}
    </View>
  );
}
