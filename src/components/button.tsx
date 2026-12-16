import * as Haptics from 'expo-haptics';
import { ActivityIndicator, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';

import { radius, spacing, useColors } from '@/theme';

import { Icon, type IconName } from './icon';
import { Txt } from './text';

type Variant = 'primary' | 'secondary' | 'ghost' | 'sos' | 'sosSoft';

export function Button({
  title,
  onPress,
  variant = 'primary',
  icon,
  disabled,
  loading,
  accessibilityLabel,
  accessibilityHint,
  style,
}: {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: IconName;
  disabled?: boolean;
  loading?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
}) {
  const c = useColors();
  const look = {
    primary: { bg: c.primary, pressed: c.primaryPressed, fg: c.onPrimary, border: 'transparent' },
    secondary: { bg: c.surface, pressed: c.surfaceSunk, fg: c.primary, border: c.border },
    ghost: { bg: 'transparent', pressed: c.surfaceSunk, fg: c.primary, border: 'transparent' },
    sos: { bg: c.sos, pressed: c.sosPressed, fg: c.onSos, border: 'transparent' },
    sosSoft: { bg: c.sosSoft, pressed: c.sosSoft, fg: c.onSosSoft, border: c.sos },
  }[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!disabled, busy: !!loading }}
      disabled={disabled || loading}
      onPress={() => {
        if (process.env.EXPO_OS === 'ios') void Haptics.selectionAsync();
        onPress?.();
      }}
      style={({ pressed }) => [
        {
          minHeight: 52,
          paddingVertical: spacing.sm,
          paddingHorizontal: spacing.md,
          borderRadius: radius.md,
          borderCurve: 'continuous',
          borderWidth: look.border === 'transparent' ? 0 : 1,
          borderColor: look.border,
          backgroundColor: pressed ? look.pressed : look.bg,
          opacity: disabled ? 0.45 : 1,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={look.fg} />
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
          {icon ? <Icon name={icon} size={20} color={look.fg} strokeWidth={2} /> : null}
          <Txt variant="button" style={{ color: look.fg, textAlign: 'center' }}>
            {title}
          </Txt>
        </View>
      )}
    </Pressable>
  );
}
