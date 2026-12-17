import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, View } from 'react-native';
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
  return (
    <KeyboardAvoidingView behavior={process.env.EXPO_OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: spacing.lg }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {illustration ? (
          <Animated.View entering={FadeIn.duration(360)} style={{ marginBottom: spacing.md }}>
            <Art name={illustration} />
          </Animated.View>
        ) : null}
        <Animated.View entering={enter} style={{ paddingHorizontal: spacing.lg, gap: spacing.md, flexGrow: 1, justifyContent: center ? 'center' : 'flex-start' }}>
          {children}
        </Animated.View>
      </ScrollView>
      {footer ? (
        <View
          style={{
            paddingHorizontal: spacing.lg,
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
