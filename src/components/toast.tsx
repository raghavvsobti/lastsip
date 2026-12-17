import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { shadows, spacing, useColors, useTypography } from '@/theme';

import { Txt } from './text';

/** A small, polite toast. `useToast` returns the element to render and a `show` function. */
export function useToast(ms = 2500) {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    if (!text) return;
    const t = setTimeout(() => setText(null), ms);
    return () => clearTimeout(t);
  }, [text, ms]);
  return [text ? <Toast key={text} text={text} /> : null, setText] as const;
}

function Toast({ text }: { text: string }) {
  const { radius } = useTypography();
  const c = useColors();
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: spacing.lg, right: spacing.lg, bottom: 96, alignItems: 'center' }}>
      <View accessibilityLiveRegion="polite" accessibilityRole="alert" style={{ backgroundColor: c.text, borderRadius: radius.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, boxShadow: shadows.raised }}>
        <Txt variant="label" style={{ color: c.background }}>
          {text}
        </Txt>
      </View>
    </View>
  );
}
