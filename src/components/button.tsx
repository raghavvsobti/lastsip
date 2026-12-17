import { ActivityIndicator, View, type StyleProp, type ViewStyle } from 'react-native';

import { haptics } from '@/lib/haptics';
import { shadows, spacing, useColors, useTypography } from '@/theme';

import { Icon, type IconName } from './icon';
import { PressableScale } from './pressable-scale';
import { Txt } from './text';

type Variant = 'primary' | 'secondary' | 'ghost' | 'sos' | 'sosSoft';

/** 56 pt buttons with spring press feedback and a haptic tap on commit. */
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
  size = 'lg',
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
  size?: 'lg' | 'md';
}) {
  const { radius } = useTypography();
  const c = useColors();
  const look = {
    primary: { bg: c.primary, fg: c.onPrimary, border: 'transparent', shadow: shadows.button },
    secondary: { bg: c.surface, fg: c.text, border: c.border, shadow: shadows.card },
    ghost: { bg: 'transparent', fg: c.primary, border: 'transparent', shadow: undefined },
    sos: { bg: c.sos, fg: c.onSos, border: 'transparent', shadow: shadows.sos },
    sosSoft: { bg: c.sosSoft, fg: c.onSosSoft, border: 'transparent', shadow: undefined },
  }[variant];
  const off = disabled || loading;
  return (
    <PressableScale
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!off, busy: !!loading }}
      disabled={off}
      onPress={() => {
        if (variant === 'sos') haptics.heavy();
        else haptics.tap();
        onPress?.();
      }}
      style={[
        {
          minHeight: size === 'lg' ? 56 : 48,
          paddingVertical: spacing.sm,
          paddingHorizontal: spacing.lg,
          borderRadius: radius.md,
          borderCurve: 'continuous',
          borderWidth: look.border === 'transparent' ? 0 : 1,
          borderColor: look.border,
          backgroundColor: off && variant === 'primary' ? c.surfaceSunk : look.bg,
          boxShadow: off ? undefined : look.shadow,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? c.textMuted : look.fg} />
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
          {icon ? <Icon name={icon} size={20} color={off && variant === 'primary' ? c.textMuted : look.fg} strokeWidth={2} /> : null}
          <Txt variant="button" style={{ color: off && variant === 'primary' ? c.textMuted : look.fg, flexShrink: 1, textAlign: 'center' }}>
            {title}
          </Txt>
        </View>
      )}
    </PressableScale>
  );
}
