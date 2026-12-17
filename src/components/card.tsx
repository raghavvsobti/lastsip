import { View, type ViewProps } from 'react-native';

import { shadows, spacing, useColors, useTypography } from '@/theme';

export function Card({ style, tone = 'surface', ...props }: ViewProps & { tone?: 'surface' | 'win' | 'tint' | 'sos' | 'sunk' }) {
  const { radius } = useTypography();
  const c = useColors();
  const bg = { surface: c.surface, win: c.winSoft, tint: c.primaryTint, sos: c.sosSoft, sunk: c.surfaceSunk }[tone];
  return (
    <View
      {...props}
      style={[
        {
          backgroundColor: bg,
          borderRadius: radius.lg,
          borderCurve: 'continuous',
          padding: spacing.md,
          gap: spacing.xs,
          boxShadow: tone === 'surface' ? shadows.card : undefined,
        },
        style,
      ]}
    />
  );
}
