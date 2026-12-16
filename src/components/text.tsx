import { Text, type TextProps } from 'react-native';

import { type, useColors } from '@/theme';

type Variant = keyof typeof type;
type Tone = 'default' | 'soft' | 'muted' | 'primary' | 'onPrimary' | 'win' | 'sos' | 'onSos' | 'onHero';

export function Txt({
  variant = 'body',
  tone = 'default',
  style,
  ...props
}: TextProps & { variant?: Variant; tone?: Tone }) {
  const c = useColors();
  const color = {
    default: c.text,
    soft: c.textSoft,
    muted: c.textMuted,
    primary: c.primary,
    onPrimary: c.onPrimary,
    win: c.onWinSoft,
    sos: c.sos,
    onSos: c.onSos,
    onHero: c.onHero,
  }[tone];
  return <Text maxFontSizeMultiplier={2} {...props} style={[type[variant], { color }, style]} />;
}

/** Screen-level heading. Marked as a header for screen readers. */
export function Title({ children, style, ...props }: TextProps) {
  return (
    <Txt variant="title" accessibilityRole="header" {...props} style={style}>
      {children}
    </Txt>
  );
}
