/**
 * Keeps scheduled notifications in step with the state, and handles taps:
 * the full text of a private notification is shown here, inside the app.
 */
import * as Notifications from 'expo-notifications';
import { router, type Href } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Txt } from '@/components/text';
import { useApp } from '@/store';
import { radius, shadows, spacing, useColors } from '@/theme';

import { reschedule } from './notifications';

export function NotificationBridge() {
  const state = useApp((s) => s);
  const [banner, setBanner] = useState<string | null>(null);
  const c = useColors();
  const insets = useSafeAreaInsets();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reschedule (debounced) when anything that affects the plan changes.
  const key = JSON.stringify([
    state.program,
    state.route,
    state.doctor,
    state.numbers,
    state.freeSince,
    state.settings,
    state.coach.booking,
    state.bestStreakDays,
  ]);
  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void reschedule(state).catch(() => undefined), 800);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    const open = (r: Notifications.NotificationResponse | null) => {
      const data = r?.notification.request.content.data as { full?: string; route?: string } | undefined;
      if (!data) return;
      if (data.full) setBanner(data.full);
      if (data.route) router.push(data.route as Href);
    };
    // Cold start: the tap that opened the app.
    void Notifications.getLastNotificationResponseAsync().then(open);
    const sub = Notifications.addNotificationResponseReceivedListener(open);
    return () => sub.remove();
  }, []);

  useEffect(() => {
    if (!banner) return;
    const t = setTimeout(() => setBanner(null), 8000);
    return () => clearTimeout(t);
  }, [banner]);

  if (!banner) return null;
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, top: insets.top + spacing.xs, paddingHorizontal: spacing.md }}>
      <Pressable
        onPress={() => setBanner(null)}
        accessibilityRole="alert"
        accessibilityLiveRegion="assertive"
        style={{ backgroundColor: c.surface, borderRadius: radius.md, padding: spacing.md, boxShadow: shadows.raised }}
      >
        <Txt variant="callout">{banner}</Txt>
      </Pressable>
    </View>
  );
}
