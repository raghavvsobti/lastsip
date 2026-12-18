// Use a browser picker so web design reviews can follow the same onboarding flow.
import { View } from 'react-native';

import { spacing, useColors, useTypography } from '@/theme';

import { Icon, type IconName } from './icon';
import { Txt } from './text';

export function PickerField({ label, helper, mode, value, display, icon, placeholder, onChange, maximumDate, minimumDate }: { label: string; helper?: string; mode: 'date' | 'time'; value: Date | null; display: string; onChange: (d: Date) => void; maximumDate?: Date; minimumDate?: Date; icon?: IconName; placeholder?: string }) {
  const { radius } = useTypography();
  const c = useColors();
  const two = (n: number) => String(n).padStart(2, '0');
  const dateString = (d: Date) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  const current = !value ? '' : mode === 'date' ? dateString(value) : `${two(value.getHours())}:${two(value.getMinutes())}`;
  return (
    <View style={{ gap: 6 }}>
      <Txt variant="label">{label}</Txt>
      {helper ? (
        <Txt variant="caption" tone="soft">
          {helper}
        </Txt>
      ) : null}
      <View style={{ minHeight: 60, borderRadius: radius.md, borderWidth: 1.5, borderColor: c.border, backgroundColor: c.surface, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md }}>
        <Icon name={icon ?? (mode === 'date' ? 'calendar' : 'clock')} color={c.primary} size={22} />
        <Txt variant="heading" style={{ flex: 1, color: value ? c.text : c.textMuted }}>
          {value ? display : placeholder}
        </Txt>
        <Icon name="chevronRight" color={c.textMuted} size={18} />
        <input
          type={mode}
          aria-label={label}
          defaultValue={current}
          max={maximumDate && mode === 'date' ? dateString(maximumDate) : undefined}
          min={minimumDate && mode === 'date' ? dateString(minimumDate) : undefined}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
          onClick={(event) => event.currentTarget.showPicker?.()}
          onChange={({ currentTarget }) => {
            if (!currentTarget.validity.valid || !currentTarget.value) return;
            const next = new Date(mode === 'date' ? currentTarget.value + 'T12:00' : '2000-01-01T' + currentTarget.value);
            if (Number.isFinite(next.getTime())) onChange(next);
          }}
        />
      </View>
    </View>
  );
}
