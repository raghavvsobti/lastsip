import { View } from 'react-native';

import { exercises } from '@/content';
import { scaleTilt } from '@/logic/scale';
import { spacing, useColors, useTypography } from '@/theme';

import { Card } from './card';
import { Txt } from './text';

/**
 * 2.2d: the user's scale. Left pan is fixed ("A short buzz", "An hour or two of calm", "A pause").
 * Right pan holds the ticked things, each drawn bigger for a bigger weight. The pans move to match.
 * Text only moves up and down, never rotates, so it stays readable at large text sizes.
 */
export function ScalePicture({ items }: { items: { label: string; weight: 1 | 2 | 3 }[] }) {
  const c = useColors();
  const { radius } = useTypography();
  const left = exercises.beliefTest.gains.leftPan;
  const tilt = scaleTilt(items.map((i) => i.weight));
  const shift = tilt * 8;
  const size = { 1: 'callout', 2: 'bodyLarge', 3: 'heading' } as const;
  return (
    <View accessible accessibilityLabel={[...left, ...items.map((i) => i.label)].join(', ')} style={{ gap: spacing.xs }}>
      <View style={{ height: 3, borderRadius: 2, backgroundColor: c.textMuted, marginHorizontal: spacing.lg, transform: [{ rotate: `${tilt * 2}deg` }] }} />
      <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' }}>
        <Card style={{ flex: 1, gap: spacing.xs, marginTop: Math.max(0, -shift) , borderRadius: radius.md }}>
          {left.map((l) => (
            <Txt key={l} variant="callout" tone="soft">
              {l}
            </Txt>
          ))}
        </Card>
        <Card tone="win" style={{ flex: 1, gap: spacing.xs, marginTop: Math.max(0, shift), borderRadius: radius.md, minHeight: 56 }}>
          {items.map((i) => (
            <Txt key={i.label} variant={size[i.weight]} style={{ color: c.onWinSoft }}>
              {i.label}
            </Txt>
          ))}
        </Card>
      </View>
    </View>
  );
}
