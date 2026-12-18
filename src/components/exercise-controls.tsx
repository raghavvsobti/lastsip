/**
 * Controls for the exercise screen types the copy needs: timer, checklist, rank
 * (drag to reorder) and a timed voice guide. Built on the theme hooks only, so all
 * six themes work. The slider, chips and diary controls live in controls.tsx.
 */
import * as Speech from 'expo-speech';
import { useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';

import { pending } from '@/content/app-strings';
import { haptics } from '@/lib/haptics';
import { moveItem } from '@/logic/exercises';
import { speechSeconds } from '@/logic/scripts';
import { shadows, spacing, useColors, useTypography } from '@/theme';

import { ProgressBar, Tick } from './controls';
import { Icon } from './icon';
import { Txt } from './text';

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, '0')}`;

/** Countdown from `seconds` to 0:00. Uses wall-clock time so it stays right if the screen sleeps. */
export function CountdownTimer({ seconds, running, onDone }: { seconds: number; running: boolean; onDone: () => void }) {
  const { type } = useTypography();
  const c = useColors();
  const [left, setLeft] = useState(seconds);
  const done = useRef(false);
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);
  useEffect(() => {
    if (!running) return;
    const end = Date.now() + seconds * 1000;
    const id = setInterval(() => {
      const next = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setLeft(next);
      if (next === 0 && !done.current) {
        done.current = true;
        clearInterval(id);
        haptics.success();
        onDoneRef.current();
      }
    }, 250);
    return () => clearInterval(id);
  }, [running, seconds]);
  return (
    <View style={{ gap: spacing.sm, alignItems: 'center' }} accessible accessibilityRole="timer" accessibilityLabel={mmss(left)} accessibilityLiveRegion="polite">
      <Txt style={[type.bigNumber, { fontSize: 64, lineHeight: 72, color: c.text, fontVariant: ['tabular-nums'] }]}>{mmss(left)}</Txt>
      <View style={{ alignSelf: 'stretch' }}>
        <ProgressBar value={1 - left / seconds} tone="primary" />
      </View>
    </View>
  );
}

/** A list of tick boxes. */
export function Checklist({ items, checked, onToggle }: { items: readonly string[]; checked: readonly string[]; onToggle: (item: string) => void }) {
  return (
    <View style={{ gap: spacing.xxs }}>
      {items.map((item) => (
        <Tick key={item} label={item} checked={checked.includes(item)} onChange={() => onToggle(item)} />
      ))}
    </View>
  );
}

const ROW = 64;
const GAP = 8;

/**
 * Drag to rank: hold a row and drag it up or down. Screen readers get "move up" and
 * "move down" actions on each row.
 */
export function RankList({ items, onChange }: { items: readonly string[]; onChange: (next: string[]) => void }) {
  const { radius } = useTypography();
  const c = useColors();
  const [drag, setDrag] = useState<{ index: number; dy: number; startY: number } | null>(null);
  const target = drag ? Math.max(0, Math.min(items.length - 1, drag.index + Math.round(drag.dy / (ROW + GAP)))) : -1;
  const release = (index: number, dy: number) => {
    setDrag(null);
    const to = Math.max(0, Math.min(items.length - 1, index + Math.round(dy / (ROW + GAP))));
    if (to !== index) {
      haptics.select();
      onChange(moveItem(items, index, to));
    }
  };

  return (
    <View style={{ gap: GAP }}>
      {items.map((item, i) => {
        const active = drag?.index === i;
        const shift = !drag || active ? 0 : drag.index < i && target >= i ? -(ROW + GAP) : drag.index > i && target <= i ? ROW + GAP : 0;
        return (
          <View
            key={item}
            onStartShouldSetResponder={() => true}
            onMoveShouldSetResponder={() => true}
            onResponderTerminationRequest={() => false}
            onResponderGrant={(e) => {
              haptics.select();
              setDrag({ index: i, dy: 0, startY: e.nativeEvent.pageY });
            }}
            onResponderMove={(e) => setDrag((d) => (d ? { ...d, dy: e.nativeEvent.pageY - d.startY } : d))}
            onResponderRelease={(e) => release(i, drag ? e.nativeEvent.pageY - drag.startY : 0)}
            onResponderTerminate={() => setDrag(null)}
            accessible
            accessibilityLabel={`${i + 1}. ${item}`}
            accessibilityActions={[
              { name: 'moveUp', label: pending.a11y.moveUp },
              { name: 'moveDown', label: pending.a11y.moveDown },
            ]}
            onAccessibilityAction={(e) => {
              const to = e.nativeEvent.actionName === 'moveUp' ? i - 1 : i + 1;
              if (to >= 0 && to < items.length) onChange(moveItem(items, i, to));
            }}
            style={{
              height: ROW,
              borderRadius: radius.md,
              borderCurve: 'continuous',
              borderWidth: 1.5,
              borderColor: active ? c.primary : c.border,
              backgroundColor: active ? c.primaryTint : c.surface,
              boxShadow: active ? shadows.raised : shadows.card,
              flexDirection: 'row',
              alignItems: 'center',
              gap: spacing.sm,
              paddingHorizontal: spacing.md,
              zIndex: active ? 2 : 1,
              transform: [{ translateY: active ? drag!.dy : shift }],
            }}
          >
            <Txt variant="heading" tone="primary" style={{ width: 24, fontVariant: ['tabular-nums'] }}>
              {String(i + 1)}
            </Txt>
            <Txt variant="bodyStrong" numberOfLines={2} style={{ flex: 1, color: active ? c.onPrimaryTint : c.text }}>
              {item}
            </Txt>
            <View style={{ gap: 3 }}>
              {[0, 1, 2].map((k) => (
                <View key={k} style={{ width: 18, height: 2, borderRadius: 1, backgroundColor: c.textMuted }} />
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );
}

/** "(pause 3s)" markers split a line into spoken parts, each followed by its pause in seconds. */
export function guideSegments(lines: readonly string[]): { text: string; pause: number }[] {
  const out: { text: string; pause: number }[] = [];
  for (const line of lines) {
    const parts = line.split(/\s?\(pause (\d+)s\)\s?/);
    for (let i = 0; i < parts.length; i += 2) {
      const text = parts[i].trim();
      const pause = Number(parts[i + 1] ?? 0);
      if (text) out.push({ text, pause });
      else if (pause && out.length) out[out.length - 1].pause += pause;
    }
  }
  return out;
}

/** Total seconds of a guide: speaking time plus the written pauses. */
export const guideSeconds = (lines: readonly string[]) => Math.ceil(guideSegments(lines).reduce((s, g) => s + speechSeconds(g.text) + g.pause, 0));

/**
 * A timed voice guide. The device voice reads each line (the same for every user), a soft
 * wave moves, and the on-screen line stays. The clock drives the guide, so it always ends
 * even if the device has no voice.
 */
export function VoiceGuide({ lines, onScreen, onDone }: { lines: readonly string[]; onScreen: string; onDone: () => void }) {
  const c = useColors();
  const segments = useMemo(() => guideSegments(lines), [lines]);
  const total = useMemo(() => guideSeconds(lines), [lines]);
  const [elapsed, setElapsed] = useState(0);
  const spoken = useRef(-1);
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const start = Date.now();
    const starts: number[] = [];
    segments.reduce((t, s) => {
      starts.push(t);
      return t + speechSeconds(s.text) + s.pause;
    }, 0);
    const id = setInterval(() => {
      const t = (Date.now() - start) / 1000;
      setElapsed(t);
      const due = starts.filter((s) => s <= t).length - 1;
      if (due > spoken.current && due < segments.length) {
        spoken.current = due;
        try {
          Speech.speak(segments[due].text, { rate: 0.9 });
        } catch {
          // No voice on this device: the on-screen guide continues.
        }
      }
      if (t >= total) {
        clearInterval(id);
        onDoneRef.current();
      }
    }, 250);
    return () => {
      clearInterval(id);
      void Speech.stop()?.catch?.(() => undefined);
    };
  }, [segments, total]);

  const wave = Math.sin(elapsed * 0.8);
  return (
    <View style={{ gap: spacing.lg, alignItems: 'center', paddingVertical: spacing.lg }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 4, height: 80 }} importantForAccessibility="no-hide-descendants">
        {Array.from({ length: 13 }, (_, i) => (
          <View key={i} style={{ width: 10, borderRadius: 5, backgroundColor: c.primary, opacity: 0.35 + 0.05 * (i % 4), height: 24 + 28 * (1 + Math.sin(elapsed * 1.2 + i * 0.5) * 0.5 + wave * 0.3) }} />
        ))}
      </View>
      <Txt variant="title" style={{ textAlign: 'center' }} accessibilityRole="header">
        {onScreen}
      </Txt>
      <View style={{ alignSelf: 'stretch' }}>
        <ProgressBar value={elapsed / total} tone="primary" />
      </View>
      <Txt variant="caption" tone="muted" style={{ fontVariant: ['tabular-nums'] }}>
        {mmss(Math.max(0, total - elapsed))}
      </Txt>
    </View>
  );
}

/** Small icon + text line for personal reminders (top trigger, plan, truer thought). */
export function InfoLine({ text, icon = 'bulb' }: { text: string; icon?: 'bulb' | 'heart' | 'shield' | 'moon' | 'star' }) {
  const c = useColors();
  return (
    <View style={{ flexDirection: 'row', gap: spacing.xs, alignItems: 'center' }}>
      <Icon name={icon} size={16} color={c.primary} />
      <Txt variant="callout" tone="soft" style={{ flex: 1 }}>
        {text}
      </Txt>
    </View>
  );
}
