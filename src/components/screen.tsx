import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { spacing, useColors } from '@/theme';

import { Icon } from './icon';
import { Txt } from './text';

/**
 * Standard scrolling screen: sand background, 24 pt side padding, optional top
 * bar (back or close) and a footer pinned above the home indicator for the main buttons.
 */
export function Screen({
  children,
  footer,
  topBar,
  scroll = true,
  contentStyle,
  background,
}: {
  children: ReactNode;
  footer?: ReactNode;
  topBar?: ReactNode;
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  background?: string;
}) {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const body = [
    { paddingHorizontal: spacing.lg, paddingTop: topBar ? spacing.xs : insets.top + spacing.md, paddingBottom: spacing.lg, gap: spacing.md },
    contentStyle,
  ];
  return (
    <KeyboardAvoidingView behavior={process.env.EXPO_OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: background ?? c.background }}>
      {topBar ? <View style={{ paddingTop: insets.top }}>{topBar}</View> : null}
      {scroll ? (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={body} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, body]}>{children}</View>
      )}
      {footer ? (
        <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.sm, paddingBottom: Math.max(insets.bottom, spacing.md), gap: spacing.sm }}>
          {footer}
        </View>
      ) : null}
    </KeyboardAvoidingView>
  );
}

/** Top bar with a back or close button, an optional centred label and a right slot. */
export function TopBar({
  label,
  mode = 'back',
  onLeave,
  right,
  leaveLabel,
}: {
  label?: string;
  mode?: 'back' | 'close' | 'none';
  onLeave?: () => void;
  right?: ReactNode;
  leaveLabel?: string;
}) {
  const c = useColors();
  const leave = onLeave ?? (() => (router.canGoBack() ? router.back() : router.replace('/')));
  return (
    <View style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.sm, gap: spacing.xs }}>
      {mode === 'none' ? (
        <View style={{ width: 48 }} />
      ) : (
        <Pressable
          onPress={leave}
          accessibilityRole="button"
          // NOT IN APPROVED COPY: screen-reader label only (docs/CONTENT.md).
          accessibilityLabel={leaveLabel ?? (mode === 'close' ? 'Close' : 'Back')}
          hitSlop={8}
          style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}
        >
          <Icon name={mode === 'close' ? 'close' : 'chevronLeft'} color={c.text} size={26} strokeWidth={2} />
        </Pressable>
      )}
      <View style={{ flex: 1, alignItems: 'center' }}>
        {label ? (
          <Txt variant="label" tone="soft" numberOfLines={1}>
            {label}
          </Txt>
        ) : null}
      </View>
      <View style={{ minWidth: 48, alignItems: 'flex-end' }}>{right}</View>
    </View>
  );
}
