import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';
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
  stepLayout,
}: {
  children: ReactNode;
  footer?: ReactNode;
  topBar?: ReactNode;
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  background?: string;
  stepLayout?: boolean;
}) {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { width, height, fontScale } = useWindowDimensions();
  const gutter = width < 370 ? spacing.md : spacing.lg;
  const column = { width: '100%', maxWidth: 640, alignSelf: 'center' } as const;
  // Keep every action reachable if scaled labels would crowd out the reading area.
  const inline = scroll && (fontScale > 1.3 || height < 620);
  if (stepLayout) {
    // Reused lesson forms already handle their own scroll, keyboard and footer.
    return (
      <View style={{ flex: 1, backgroundColor: c.background, paddingTop: insets.top }}>
        {topBar}
        {children}
      </View>
    );
  }
  const body = [
    column,
    { paddingHorizontal: gutter, paddingTop: topBar ? spacing.xs : insets.top + spacing.md, paddingBottom: inline ? insets.bottom + spacing.lg : spacing.lg, gap: spacing.md },
    contentStyle,
  ];
  return (
    <KeyboardAvoidingView behavior={process.env.EXPO_OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: background ?? c.background }}>
      {topBar ? <View style={[column, { paddingTop: insets.top }]}>{topBar}</View> : null}
      {scroll ? (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={body} keyboardShouldPersistTaps="handled">
          {children}
          {inline && footer ? <View style={{ gap: spacing.sm }}>{footer}</View> : null}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, body]}>{children}</View>
      )}
      {footer && !inline ? (
        <View style={{ ...column, paddingHorizontal: gutter, paddingTop: spacing.sm, paddingBottom: Math.max(insets.bottom, spacing.md), gap: spacing.sm }}>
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
    <View style={{ minHeight: 60, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.sm, gap: spacing.xs }}>
      {mode === 'none' ? (
        <View style={{ width: 48 }} />
      ) : (
        <Pressable
          onPress={leave}
          accessibilityRole="button"
          // NOT IN APPROVED COPY: screen-reader label only (docs/CONTENT.md).
          accessibilityLabel={leaveLabel ?? (mode === 'close' ? 'Close' : 'Back')}
          hitSlop={8}
          style={({ pressed }) => ({ width: 44, height: 44, borderRadius: 22, backgroundColor: pressed ? c.surfaceSunk : c.surface, alignItems: 'center', justifyContent: 'center' })}
        >
          <Icon name={mode === 'close' ? 'close' : 'chevronLeft'} color={c.text} size={22} strokeWidth={2} />
        </Pressable>
      )}
      <View style={{ flex: 1, alignItems: 'center' }}>
        {label ? (
          <Txt variant="label" tone="soft" style={{ textAlign: 'center' }}>
            {label}
          </Txt>
        ) : null}
      </View>
      <View style={{ minWidth: 48, alignItems: 'flex-end' }}>{right}</View>
    </View>
  );
}
