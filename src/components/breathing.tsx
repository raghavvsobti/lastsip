import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

import { days } from '@/content';
import { fill } from '@/logic/copy';
import { spacing, useColors } from '@/theme';

import { Txt } from './text';

export const ROUNDS = 5;
export const PHASE_SECONDS = 5;
const PHASES = ['in', 'hold', 'out'] as const;
type Phase = (typeof PHASES)[number];

/**
 * 5-5-5 breathing: breathe in 5, hold 5, out 5, five rounds (75 seconds).
 * With Reduce Motion on, the circle does not grow or shrink; the phase words
 * and the 1-to-5 counter guide the user instead.
 */
export function BreathingCircle({ running, onFinish }: { running: boolean; onFinish: () => void }) {
  const c = useColors();
  const reduceMotion = useReducedMotion();
  const [tick, setTick] = useState(0); // seconds elapsed
  const scale = useSharedValue(0.6);
  const finished = useRef(false);

  const total = ROUNDS * PHASES.length * PHASE_SECONDS;
  const phaseIndex = Math.min(Math.floor(tick / PHASE_SECONDS), ROUNDS * PHASES.length - 1);
  const phase: Phase = PHASES[phaseIndex % 3];
  const round = Math.floor(phaseIndex / 3) + 1;
  const count = (tick % PHASE_SECONDS) + 1;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (tick >= total && !finished.current) {
      finished.current = true;
      onFinish();
    }
  }, [tick, total, onFinish]);

  useEffect(() => {
    if (!running || reduceMotion) {
      scale.value = reduceMotion ? 0.85 : 0.6;
      return;
    }
    const target = phase === 'out' ? 0.6 : 1;
    if (tick % PHASE_SECONDS === 0) {
      scale.value = withTiming(target, { duration: PHASE_SECONDS * 1000, easing: Easing.inOut(Easing.quad) });
    }
  }, [running, phase, tick, reduceMotion, scale]);

  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const label = days.day6.breathing.phases[phase];

  return (
    <View style={{ alignItems: 'center', gap: spacing.lg }}>
      <View
        accessible
        accessibilityRole="timer"
        accessibilityLabel={`${label}. ${count}. ${fill(days.day6.breathing.round, { '1': round })}`}
        accessibilityLiveRegion="polite"
        style={{ width: '100%', maxWidth: 276, aspectRatio: 1, alignItems: 'center', justifyContent: 'center' }}
      >
        <Animated.View
          style={[
            {
              position: 'absolute', width: '100%', height: '100%', borderRadius: 999,
              backgroundColor: c.primaryTint, alignItems: 'center', justifyContent: 'center',
            },
            style,
          ]}
        >
          {[0.88, 0.74, 0.6].map((ratio) => (
            <View
              key={ratio}
              style={{
                width: `${ratio * 100}%`, aspectRatio: 1, position: 'absolute',
                borderRadius: 999, borderWidth: 1, borderColor: c.primary, opacity: 1 - ratio,
              }}
            />
          ))}
        </Animated.View>
        <View style={{ alignItems: 'center', backgroundColor: c.primaryTint, padding: spacing.xs, borderRadius: 24 }}>
          <Txt variant="heading" style={{ color: c.onPrimaryTint, textAlign: 'center' }}>{label}</Txt>
          {running ? (
            <Txt variant="display" style={{ color: c.onPrimaryTint, fontVariant: ['tabular-nums'] }}>
              {count}
            </Txt>
          ) : null}
        </View>
      </View>
      <View style={{ alignItems: 'center', gap: spacing.sm }}>
        <View style={{ flexDirection: 'row', gap: spacing.xs }}>
          {Array.from({ length: ROUNDS }, (_, i) => (
            <View key={i} style={{
              width: 28, height: 5, borderRadius: 5,
              backgroundColor: i < round ? c.primary : c.border,
            }} />
          ))}
        </View>
        <Txt variant="label" tone="soft">
          {fill(days.day6.breathing.round, { '1': round })}
        </Txt>
      </View>
    </View>
  );
}
