import { useState, type ComponentRef, type Ref } from 'react';
import { Pressable, TextInput, View, type TextInputProps } from 'react-native';

import { haptics } from '@/lib/haptics';
import { radius, shadows, spacing, type, useColors } from '@/theme';

import { Icon } from './icon';
import { PressableScale } from './pressable-scale';
import { Txt } from './text';

/** A single answer, as a card with a radio (or check) mark. 56 pt minimum. */
export function Choice({
  label,
  selected,
  onPress,
  tone = 'default',
  multi,
  hint,
}: {
  label: string;
  selected?: boolean;
  onPress: () => void;
  tone?: 'default' | 'correct';
  multi?: boolean;
  hint?: string;
}) {
  const c = useColors();
  const accent = tone === 'correct' ? c.win : c.primary;
  return (
    <PressableScale
      onPress={() => {
        haptics.select();
        onPress();
      }}
      accessibilityRole={multi ? 'checkbox' : 'radio'}
      accessibilityState={{ checked: !!selected }}
      accessibilityLabel={label}
      style={{
        minHeight: 60,
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        borderRadius: radius.md,
        borderCurve: 'continuous',
        borderWidth: 1.5,
        borderColor: selected ? accent : c.border,
        backgroundColor: selected ? c.primaryTint : c.surface,
        boxShadow: selected ? undefined : shadows.card,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
      }}
    >
      <View
        style={{
          width: 24,
          height: 24,
          borderRadius: multi ? 7 : 12,
          borderWidth: selected ? 0 : 2,
          borderColor: c.textMuted,
          backgroundColor: selected ? accent : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {selected ? (
          multi ? (
            <Icon name="check" size={16} color={c.onPrimary} strokeWidth={3} />
          ) : (
            <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: c.onPrimary }} />
          )
        ) : null}
      </View>
      <View style={{ flex: 1 }}>
        <Txt variant="bodyStrong" style={{ color: selected ? c.onPrimaryTint : c.text }}>
          {label}
        </Txt>
        {hint ? (
          <Txt variant="caption" tone="soft">
            {hint}
          </Txt>
        ) : null}
      </View>
    </PressableScale>
  );
}

/** Wrapping chips for multi-select (triggers, slip causes, plans). */
export function Chips({ options, selected, onToggle }: { options: readonly string[]; selected: readonly string[]; onToggle: (o: string) => void }) {
  const c = useColors();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
      {options.map((o) => {
        const on = selected.includes(o);
        return (
          <PressableScale
            key={o}
            onPress={() => {
              haptics.select();
              onToggle(o);
            }}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: on }}
            accessibilityLabel={o}
            style={{
              minHeight: 48,
              maxWidth: '100%',
              paddingVertical: spacing.xs,
              paddingHorizontal: spacing.md,
              borderRadius: radius.full,
              borderWidth: 1.5,
              borderColor: on ? c.primary : c.border,
              backgroundColor: on ? c.primary : c.surface,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
            }}
          >
            {on ? <Icon name="check" size={16} color={c.onPrimary} strokeWidth={2.5} /> : null}
            <Txt variant="label" style={{ flexShrink: 1, color: on ? c.onPrimary : c.text }}>
              {o}
            </Txt>
          </PressableScale>
        );
      })}
    </View>
  );
}

/**
 * Two big answer tiles side by side (True / False, Yes / No). 64 pt tall, the
 * chosen one fills teal with a check, press scales, one selection haptic.
 */
export function Segmented<T extends string>({ options, value, onChange }: { options: readonly { id: T; label: string }[]; value: T | null; onChange: (v: T) => void }) {
  const c = useColors();
  return (
    <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: spacing.sm }}>
      {options.map((o) => {
        const on = value === o.id;
        return (
          <PressableScale
            key={o.id}
            onPress={() => {
              haptics.select();
              onChange(o.id);
            }}
            accessibilityRole="radio"
            accessibilityState={{ checked: on }}
            accessibilityLabel={o.label}
            style={{
              flex: 1,
              minHeight: 64,
              borderRadius: radius.md,
              borderCurve: 'continuous',
              flexDirection: 'row',
              gap: spacing.xs,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1.5,
              borderColor: on ? c.primary : c.border,
              backgroundColor: on ? c.primary : c.surface,
              boxShadow: on ? shadows.button : shadows.card,
            }}
          >
            {on ? <Icon name="check" size={18} color={c.onPrimary} strokeWidth={3} /> : null}
            <Txt variant="bodyStrong" style={{ color: on ? c.onPrimary : c.text }}>
              {o.label}
            </Txt>
          </PressableScale>
        );
      })}
    </View>
  );
}

/** Tick box with a label (consent ticks, share-card name tick). */
export function Tick({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  const c = useColors();
  return (
    <Pressable
      onPress={() => {
        haptics.select();
        onChange(!checked);
      }}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={label}
      style={{ flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, paddingVertical: spacing.xs, minHeight: 48 }}
    >
      <View
        style={{
          marginTop: 1,
          width: 24,
          height: 24,
          borderRadius: 7,
          borderWidth: checked ? 0 : 2,
          borderColor: c.textMuted,
          backgroundColor: checked ? c.primary : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {checked ? <Icon name="check" size={16} color={c.onPrimary} strokeWidth={3} /> : null}
      </View>
      <Txt variant="callout" style={{ flex: 1 }}>
        {label}
      </Txt>
    </Pressable>
  );
}

/** Text field: label above, helper below, a 2 pt focus ring, a calm note for validation. */
export type InputRef = ComponentRef<typeof TextInput>;

export function Field({
  label,
  helper,
  note,
  prefix,
  ...props
}: TextInputProps & { label?: string; helper?: string; note?: string | null; prefix?: string; ref?: Ref<InputRef> }) {
  const c = useColors();
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ gap: 6 }}>
      {label ? <Txt variant="label">{label}</Txt> : null}
      {helper ? (
        <Txt variant="caption" tone="soft">
          {helper}
        </Txt>
      ) : null}
      <View
        style={{
          flexDirection: 'row',
          alignItems: props.multiline ? 'flex-start' : 'center',
          minHeight: props.multiline ? 120 : 56,
          paddingHorizontal: spacing.md,
          borderRadius: radius.md,
          borderCurve: 'continuous',
          borderWidth: focused ? 2 : 1.5,
          borderColor: focused ? c.primary : note ? c.winIcon : c.textMuted,
          backgroundColor: c.surface,
        }}
      >
        {prefix ? (
          <Txt variant="bodyStrong" tone="muted" style={{ marginRight: spacing.xs }}>
            {prefix}
          </Txt>
        ) : null}
        <TextInput
          placeholderTextColor={c.textMuted}
          accessibilityLabel={label ?? props.placeholder}
          accessibilityHint={helper}
          selectionColor={c.primary}
          cursorColor={c.primary}
          {...props}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          style={[
            type.body,
            {
              flex: 1,
              color: c.text,
              paddingVertical: props.multiline ? spacing.sm : 0,
              minHeight: props.multiline ? 104 : 52,
              textAlignVertical: props.multiline ? 'top' : 'center',
              outlineStyle: 'none',
            } as object,
            props.style,
          ]}
        />
      </View>
      {note ? (
        <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }} accessibilityLiveRegion="polite">
          <Icon name="alert" size={14} color={c.winIcon} />
          <Txt variant="caption" style={{ color: c.onWinSoft, flex: 1 }}>
            {note}
          </Txt>
        </View>
      ) : null}
    </View>
  );
}

function StepButton({ icon, onPress }: { icon: 'plus' | 'minus'; onPress: () => void }) {
  const c = useColors();
  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={icon === 'plus' ? '+' : '-'}
      style={{ width: 56, height: 56, borderRadius: radius.md, backgroundColor: c.surfaceSunk, alignItems: 'center', justifyContent: 'center' }}
    >
      {icon === 'plus' ? <Icon name="plus" color={c.text} strokeWidth={2.2} /> : <View style={{ width: 14, height: 2.2, borderRadius: 1, backgroundColor: c.text }} />}
    </PressableScale>
  );
}

/** Whole-number stepper with large +/- targets and a typed value in the middle. */
export function Stepper({ label, helper, value, onChange, min = 0, max = 300, step = 1 }: { label: string; helper?: string; value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number }) {
  const c = useColors();
  const set = (v: number) => {
    const next = Math.max(min, Math.min(max, v));
    if (next !== value) haptics.select();
    onChange(next);
  };
  return (
    <View style={{ gap: 6 }}>
      <Txt variant="label">{label}</Txt>
      {helper ? (
        <Txt variant="caption" tone="soft">
          {helper}
        </Txt>
      ) : null}
      <View
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={label}
        accessibilityValue={{ min, max, now: value }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => set(value + (e.nativeEvent.actionName === 'increment' ? step : -step))}
        style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: 4, borderRadius: radius.lg, backgroundColor: c.surface, borderWidth: 1.5, borderColor: c.border }}
      >
        <StepButton icon="minus" onPress={() => set(value - step)} />
        <TextInput
          value={String(value)}
          onChangeText={(t) => set(Number(t.replace(/\D/g, '')) || 0)}
          keyboardType="number-pad"
          selectTextOnFocus
          accessibilityLabel={label}
          style={[type.bigNumber, { flex: 1, minWidth: 0, width: 80, textAlign: 'center', color: c.text, fontSize: 34, lineHeight: 40, outlineStyle: 'none' } as object]}
        />
        <StepButton icon="plus" onPress={() => set(value + step)} />
      </View>
    </View>
  );
}

export function ProgressBar({ value, tone = 'win', label, height = 8 }: { value: number; tone?: 'win' | 'primary'; label?: string; height?: number }) {
  const c = useColors();
  const pct = Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(pct * 100) }}
      style={{ height, borderRadius: height / 2, backgroundColor: c.surfaceSunk, overflow: 'hidden' }}
    >
      <View style={{ width: `${pct * 100}%`, height: '100%', borderRadius: height / 2, backgroundColor: tone === 'win' ? c.win : c.primary }} />
    </View>
  );
}

/** Reply shown after an answer or a save. */
export function Reply({ text, tone = 'tint' }: { text: string; tone?: 'tint' | 'win' | 'sos' }) {
  const c = useColors();
  const bg = { tint: c.primaryTint, win: c.winSoft, sos: c.sosSoft }[tone];
  const fg = { tint: c.onPrimaryTint, win: c.onWinSoft, sos: c.onSosSoft }[tone];
  const icon = { tint: 'message', win: 'star', sos: 'alert' } as const;
  return (
    <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', gap: spacing.sm, backgroundColor: bg, borderRadius: radius.lg, borderCurve: 'continuous', padding: spacing.md }}>
      <View style={{ paddingTop: 3 }}>
        <Icon name={icon[tone]} size={18} color={fg} />
      </View>
      <Txt variant="callout" style={{ color: fg, flex: 1 }}>
        {text}
      </Txt>
    </View>
  );
}
