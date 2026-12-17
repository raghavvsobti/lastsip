import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, FadeIn, FadeInRight } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Art, type art } from '@/illustrations';
import { EASE_OUT, spacing, useColors } from '@/theme';

const enter = FadeInRight.duration(280).easing(Easing.bezier(...EASE_OUT));

/**
 * One lesson screen: optional canvas illustration on top, the content in a
 * scroll view, and the primary action pinned in the thumb zone above the home
 * indicator. Each step slides in a few points from the right (fade only with
 * Reduce Motion, which Reanimated applies from the system setting).
 */
export function StepLayout({
  children,
  footer,
  illustration,
  center,
}: {
  children: ReactNode;
  footer?: ReactNode;
  illustration?: Exclude<keyof typeof art, 'Illustration'>;
  center?: boolean;
}) {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { width, height, fontScale } = useWindowDimensions();
  const inline = fontScale > 1.3 || height < 620;
  const gutter = width < 370 ? spacing.md : spacing.lg;
  return (
    <KeyboardAvoidingView behavior={process.env.EXPO_OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, width: '100%', alignSelf: 'center', maxWidth: 640 }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: footer ? spacing.lg : insets.bottom + spacing.lg }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {illustration ? (
          <Animated.View entering={FadeIn.duration(360)} style={{ marginBottom: spacing.md }}>
            <Art name={illustration} />
          </Animated.View>
        ) : null}
        <Animated.View entering={enter} style={{ paddingHorizontal: gutter, gap: spacing.md, flexGrow: 1, justifyContent: center ? 'center' : 'flex-start' }}>
          {children}
          {inline && footer ? <View style={{ gap: spacing.sm, paddingBottom: insets.bottom }}>{footer}</View> : null}
        </Animated.View>
      </ScrollView>
      {footer && !inline ? (
        <View
          style={{
            paddingHorizontal: gutter,
            paddingTop: spacing.sm,
            paddingBottom: Math.max(insets.bottom, spacing.md),
            gap: spacing.sm,
            backgroundColor: c.background,
            borderTopWidth: 1,
            borderTopColor: c.border,
          }}
        >
          {footer}
        </View>
      ) : null}
    </KeyboardAvoidingView>
  );
}
