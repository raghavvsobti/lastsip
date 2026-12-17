import { Children, Fragment, type ReactNode } from 'react';
import { View } from 'react-native';

import { shadows, spacing, useColors, useTypography } from '@/theme';

import { Txt } from './text';

/**
 * A grouped section (settings style): optional heading, then rows on one raised
 * surface separated by hairlines. Replaces stacks of same-size cards.
 */
export function Group({ title, children, footer }: { title?: string; children: ReactNode; footer?: string }) {
  const { radius } = useTypography();
  const c = useColors();
  const items = Children.toArray(children).filter(Boolean);
  return (
    <View style={{ gap: spacing.xs }}>
      {title ? (
        <Txt variant="label" tone="soft" accessibilityRole="header" style={{ paddingHorizontal: spacing.xs }}>
          {title}
        </Txt>
      ) : null}
      <View style={{ backgroundColor: c.surface, borderRadius: radius.lg, borderCurve: 'continuous', boxShadow: shadows.card, overflow: 'hidden' }}>
        {items.map((child, i) => (
          <Fragment key={i}>
            {i > 0 ? <View style={{ height: 1, backgroundColor: c.border, marginLeft: spacing.md }} /> : null}
            {child}
          </Fragment>
        ))}
      </View>
      {footer ? (
        <Txt variant="caption" tone="muted" style={{ paddingHorizontal: spacing.xs }}>
          {footer}
        </Txt>
      ) : null}
    </View>
  );
}
