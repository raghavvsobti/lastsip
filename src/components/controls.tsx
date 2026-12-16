import { Pressable, TextInput, View, type TextInputProps } from 'react-native';

import { radius, spacing, type, useColors } from '@/theme';

import { Icon } from './icon';
import { Txt } from './text';

/** A large tappable answer (quiz options, yes / no). */
export function Choice({
  label,
  selected,
  onPress,
  tone = 'default',
  multi,
}: {
  label: string;
  selected?: boolean;
  onPress: () => void;
  tone?: 'default' | 'correct';
  multi?: boolean;
}) {
  const c = useColors();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={multi ? 'checkbox' : 'radio'}
      accessibilityState={multi ? { checked: !!selected } : { selected: !!selected }}
      accessibilityLabel={label}
      style={({ pressed }) => ({
        minHeight: 56,
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        borderRadius: radius.md,
        borderCurve: 'continuous',
        borderWidth: 2,
        borderColor: selected ? (tone === 'correct' ? c.win : c.primary) : c.border,
        backgroundColor: selected ? c.primaryTint : pressed ? c.surfaceSunk : c.surface,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
      })}
    >
      {multi ? (
        <View
          style={{
            width: 24,
            height: 24,
            borderRadius: 6,
            borderWidth: 2,
            borderColor: selected ? c.primary : c.textMuted,
            backgroundColor: selected ? c.primary : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {selected ? <Icon name="check" size={16} color={c.onPrimary} strokeWidth={3} /> : null}
        </View>
      ) : null}
      <Txt variant="bodyStrong" style={{ flex: 1, color: selected ? c.onPrimaryTint : c.text }}>
        {label}
      </Txt>
    </Pressable>
  );
}

/** Tick box with a label (consent ticks, share-card name tick). */
export function Tick({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  const c = useColors();
  return (
    <Pressable
      onPress={() => onChange(!checked)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={label}
      style={{ flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, paddingVertical: spacing.xs, minHeight: 44 }}
    >
      <View
        style={{
          marginTop: 2,
          width: 26,
          height: 26,
          borderRadius: 7,
          borderWidth: 2,
          borderColor: checked ? c.primary : c.textMuted,
          backgroundColor: checked ? c.primary : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {checked ? <Icon name="check" size={18} color={c.onPrimary} strokeWidth={3} /> : null}
      </View>
      <Txt variant="callout" style={{ flex: 1 }}>
        {label}
      </Txt>
    </Pressable>
  );
}

export function Field({
  label,
  helper,
  ...props
}: TextInputProps & { label?: string; helper?: string }) {
  const c = useColors();
  return (
    <View style={{ gap: spacing.xs }}>
      {label ? <Txt variant="label">{label}</Txt> : null}
      {helper ? (
        <Txt variant="caption" tone="soft">
          {helper}
        </Txt>
      ) : null}
      <TextInput
        placeholderTextColor={c.textMuted}
        accessibilityLabel={label ?? props.placeholder}
        accessibilityHint={helper}
        {...props}
        style={[
          type.body,
          {
            minHeight: props.multiline ? 112 : 52,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm,
            borderRadius: radius.md,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: c.border,
            backgroundColor: c.surface,
            color: c.text,
            textAlignVertical: props.multiline ? 'top' : 'center',
          },
          props.style,
        ]}
      />
    </View>
  );
}

export function ProgressBar({ value, tone = 'win', label }: { value: number; tone?: 'win' | 'primary'; label?: string }) {
  const c = useColors();
  const pct = Math.max(0, Math.min(1, value));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(pct * 100) }}
      style={{ height: 10, borderRadius: 5, backgroundColor: c.surfaceSunk, overflow: 'hidden' }}
    >
      <View style={{ width: `${pct * 100}%`, height: '100%', borderRadius: 5, backgroundColor: tone === 'win' ? c.win : c.primary }} />
    </View>
  );
}

/** Reply shown after an answer or a save, e.g. "Saved. These are your reasons. Keep them close." */
export function Reply({ text, tone = 'tint' }: { text: string; tone?: 'tint' | 'win' | 'sos' }) {
  const c = useColors();
  const bg = { tint: c.primaryTint, win: c.winSoft, sos: c.sosSoft }[tone];
  const fg = { tint: c.onPrimaryTint, win: c.onWinSoft, sos: c.onSosSoft }[tone];
  return (
    <View accessibilityLiveRegion="polite" style={{ backgroundColor: bg, borderRadius: radius.md, borderCurve: 'continuous', padding: spacing.md }}>
      <Txt variant="callout" style={{ color: fg }}>
        {text}
      </Txt>
    </View>
  );
}
