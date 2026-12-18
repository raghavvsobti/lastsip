import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Modal, Pressable, View } from 'react-native';

import { day0 } from '@/content';
import { haptics } from '@/lib/haptics';
import { isDarkTheme, shadows, spacing, useColors, useThemeId, useTypography } from '@/theme';

import { Button } from './button';
import { Icon, type IconName } from './icon';
import { Txt } from './text';

/**
 * A large tile that shows a date or time and opens the platform picker:
 * a bottom sheet with the wheel on iOS, the system dialog on Android.
 */
export function PickerField({
  label,
  helper,
  mode,
  value,
  display,
  onChange,
  maximumDate,
  minimumDate,
  icon,
  placeholder,
}: {
  label: string;
  helper?: string;
  mode: 'date' | 'time';
  value: Date | null;
  display: string;
  onChange: (d: Date) => void;
  maximumDate?: Date;
  minimumDate?: Date;
  icon?: IconName;
  placeholder?: string;
}) {
  const { radius } = useTypography();
  const c = useColors();
  const dark = isDarkTheme(useThemeId());
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Date>(value ?? new Date(1990, 0, 1, 19, 0));
  const ios = process.env.EXPO_OS === 'ios';
  return (
    <View style={{ gap: 6 }}>
      <Txt variant="label">{label}</Txt>
      {helper ? (
        <Txt variant="caption" tone="soft">
          {helper}
        </Txt>
      ) : null}
      <Pressable
        onPress={() => {
          haptics.select();
          setDraft(value ?? draft);
          setOpen(true);
        }}
        accessibilityRole="button"
        accessibilityLabel={`${label}. ${value ? display : placeholder ?? ''}`}
        style={({ pressed }) => ({
          minHeight: 60,
          borderRadius: radius.md,
          borderWidth: 1.5,
          borderColor: open ? c.primary : c.border,
          backgroundColor: pressed ? c.surfaceSunk : c.surface,
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.sm,
          paddingHorizontal: spacing.md,
        })}
      >
        <Icon name={icon ?? (mode === 'date' ? 'calendar' : 'clock')} color={c.primary} size={22} />
        <Txt variant="heading" style={{ flex: 1, color: value ? c.text : c.textMuted, fontVariant: ['tabular-nums'] }}>
          {value ? display : placeholder}
        </Txt>
        <Icon name="chevronRight" color={c.textMuted} size={18} />
      </Pressable>

      {open && !ios ? (
        <DateTimePicker
          value={draft}
          mode={mode}
          maximumDate={maximumDate} minimumDate={minimumDate}
          onChange={(e, d) => {
            setOpen(false);
            if (e.type === 'set' && d) onChange(d);
          }}
        />
      ) : null}
      {ios ? (
        <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
          <Pressable style={{ flex: 1, backgroundColor: c.overlay }} onPress={() => setOpen(false)} accessibilityLabel={day0.ageCheck.underAgeButton} />
          <View style={{ backgroundColor: c.surface, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: spacing.lg, paddingBottom: spacing.xxl, gap: spacing.md, boxShadow: shadows.raised }}>
            <View style={{ alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: c.surfaceSunk }} />
            <Txt variant="heading">{label}</Txt>
            <DateTimePicker value={draft} mode={mode} display="spinner" textColor={c.text} themeVariant={dark ? 'dark' : 'light'} maximumDate={maximumDate} minimumDate={minimumDate} onChange={(_, d) => d && setDraft(d)} />
            <Button
              title={day0.auditC.button}
              onPress={() => {
                onChange(draft);
                setOpen(false);
              }}
            />
          </View>
        </Modal>
      ) : null}
    </View>
  );
}
