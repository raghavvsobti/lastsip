import { Pressable, View } from 'react-native';

import { radius, spacing, useColors } from '@/theme';

import { Icon, type IconName } from './icon';
import { Txt } from './text';

/** A settings / tools row: label, one line, and an action word. */
export function Row({
  label,
  line,
  action,
  onPress,
  icon,
  danger,
}: {
  label: string;
  line?: string;
  action?: string;
  onPress?: () => void;
  icon?: IconName;
  danger?: boolean;
}) {
  const c = useColors();
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={[label, line, action].filter(Boolean).join('. ')}
      style={({ pressed }) => ({
        minHeight: 64,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        padding: spacing.md,
        borderRadius: radius.lg,
        borderCurve: 'continuous',
        backgroundColor: pressed ? c.surfaceSunk : danger ? c.sosSoft : c.surface,
      })}
    >
      {icon ? (
        <View style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: danger ? c.surface : c.primaryTint }}>
          <Icon name={icon} color={danger ? c.sos : c.primary} size={22} />
        </View>
      ) : null}
      <View style={{ flex: 1, gap: 2 }}>
        <Txt variant="bodyStrong" style={danger ? { color: c.onSosSoft } : undefined}>
          {label}
        </Txt>
        {line ? (
          <Txt variant="callout" tone="soft" numberOfLines={3}>
            {line}
          </Txt>
        ) : null}
      </View>
      {action ? (
        <Txt variant="label" style={{ color: danger ? c.sos : c.primary }}>
          {action}
        </Txt>
      ) : null}
    </Pressable>
  );
}
