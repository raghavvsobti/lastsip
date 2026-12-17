import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { pending } from '@/content/app-strings';
import { shadows, spacing, useColors, useTypography } from '@/theme';

import { Txt } from './text';

/**
 * Bottom sheet for short, focused edits (voice, first name). Slides up with the
 * system modal animation, dims the screen, closes on backdrop tap or back.
 */
export function Sheet({ visible, onClose, title, children }: { visible: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const { radius } = useTypography();
  const c = useColors();
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <KeyboardAvoidingView behavior={process.env.EXPO_OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel={pending.a11y.close} style={{ position: 'absolute', inset: 0, backgroundColor: c.overlay }} />
        <ScrollView
          keyboardShouldPersistTaps="handled"
          style={{ flexGrow: 0, maxHeight: '90%', backgroundColor: c.background, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl }}
          accessibilityViewIsModal
          contentContainerStyle={{
            backgroundColor: c.background,
            borderTopLeftRadius: radius.xl,
            borderTopRightRadius: radius.xl,
            paddingHorizontal: spacing.lg,
            paddingTop: spacing.sm,
            paddingBottom: Math.max(insets.bottom, spacing.lg),
            gap: spacing.md,
            boxShadow: shadows.raised,
          }}
        >
          <View style={{ alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: c.surfaceSunk }} />
          <Txt variant="heading" accessibilityRole="header">
            {title}
          </Txt>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}
