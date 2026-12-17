import { View } from 'react-native';

import { haptics } from '@/lib/haptics';
import { spacing, useColors } from '@/theme';

import { Icon, type IconName } from './icon';
import { PressableScale } from './pressable-scale';
import { Txt } from './text';

/** A row inside a Group: leading icon, label and one line, trailing action or chevron. 64 pt tall. */
export function Row({
  label,
  line,
  action,
  onPress,
  icon,
  danger,
  trailing,
}: {
  label: string;
  line?: string;
  action?: string;
  onPress?: () => void;
  icon?: IconName;
  danger?: boolean;
  trailing?: React.ReactNode;
}) {
  const c = useColors();
  const tint = danger ? c.sos : c.primary;
  return (
    <PressableScale
      scaleTo={0.985}
      onPress={
        onPress
          ? () => {
              haptics.select();
              onPress();
            }
          : undefined
      }
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={[label, line, action].filter(Boolean).join('. ')}
      style={{ minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm, paddingHorizontal: spacing.md }}
    >
      {icon ? (
        <View style={{ width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: danger ? c.sosSoft : c.primaryTint }}>
          <Icon name={icon} color={tint} size={20} />
        </View>
      ) : null}
      <View style={{ flex: 1, gap: 2 }}>
        <Txt variant="bodyStrong" style={danger ? { color: c.sos } : undefined}>
          {label}
        </Txt>
        {line ? (
          <Txt variant="caption" tone="soft" numberOfLines={2}>
            {line}
          </Txt>
        ) : null}
      </View>
      {trailing ??
        (action ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
            <Txt variant="label" style={{ color: tint }}>
              {action}
            </Txt>
            <Icon name="chevronRight" size={18} color={c.textMuted} />
          </View>
        ) : onPress ? (
          <Icon name="chevronRight" size={18} color={c.textMuted} />
        ) : null)}
    </PressableScale>
  );
}
