// Web build (design screenshots only): a plain tile, no native picker.
import { View } from 'react-native';

import { radius, spacing, useColors } from '@/theme';

import { Icon, type IconName } from './icon';
import { Txt } from './text';

export function PickerField({ label, helper, mode, value, display, icon, placeholder }: { label: string; helper?: string; mode: 'date' | 'time'; value: Date | null; display: string; onChange: (d: Date) => void; maximumDate?: Date; icon?: IconName; placeholder?: string }) {
  const c = useColors();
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
      </View>
    </View>
  );
}
