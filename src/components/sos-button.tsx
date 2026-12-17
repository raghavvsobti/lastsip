import { router } from 'expo-router';
import { Pressable } from 'react-native';

import { app } from '@/content';
import { pending } from '@/content/app-strings';
import { shadows, spacing, useColors } from '@/theme';

import { Icon } from './icon';
import { Txt } from './text';

/** The red SOS button, bottom right on Home. Opens the craving script, then 5-5-5 breathing. */
export function SosButton() {
  const c = useColors();
  return (
    <Pressable
      onPress={() => router.push('/sos')}
      accessibilityRole="button"
      accessibilityLabel={pending.a11y.sosButton}
      style={({ pressed }) => ({
        position: 'absolute',
        right: spacing.md,
        bottom: spacing.md,
        minHeight: 56,
        paddingVertical: spacing.xs,
        paddingLeft: spacing.md,
        paddingRight: spacing.md + 4,
        borderRadius: 999,
        borderWidth: 2,
        borderColor: c.surface,
        backgroundColor: pressed ? c.sosPressed : c.sos,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
        boxShadow: shadows.sos,
      })}
    >
      <Icon name="sos" color={c.onSos} size={22} strokeWidth={2} />
      <Txt variant="button" tone="onSos" style={{ letterSpacing: 0.4 }}>
        {app.homeProgram.sos}
      </Txt>
    </Pressable>
  );
}
