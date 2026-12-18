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
import { after } from '@/content';
import { useApp } from '@/store';
import { shadows, spacing, useColors, useTypography } from '@/theme';

import { reschedule } from './notifications';

// Only local destinations emitted by planNotifications are valid tap targets.
const routes = new Set([
  '/', '/coach', '/doctor', '/timeline', '/check-in', '/one-hour', '/evening-plan', '/health-numbers',
  '/script?kind=morning', '/script?kind=night', '/script?kind=trigger',
  ...after.milestones.map(({ day }) => `/milestone?day=${day}`),
]);

/** Other destinations the after-Day-7 pushes use: exercises, monthly cards, the Day 28 check and milestones. */
const ALLOWED = [
  /^\/ongoing\/[a-z0-9-]+(\?item=[\w:%.-]+)?$/,
  /^\/monthly\/m(4|5|6|7|8|9|10|11|12)$/,
  /^\/day28-check(\?kind=84)?$/,
  /^\/milestone\?day=-?\d+$/,
  /^\/first-weekend$/,
  /^\/ongoing\/first-after\?item=[\w-]+$/,
];

export function NotificationBridge() {
  const { radius } = useTypography();
  const state = useApp((s) => s);
  const [banner, setBanner] = useState<string | null>(null);
  const c = useColors();
  const insets = useSafeAreaInsets();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reschedule (debounced) when anything that affects the plan changes.
  const key = JSON.stringify([
    state.program,
    state.safety,
    state.doctor,
    state.doctorPlan,
    state.plan,
    state.stopDate,
    state.diaryEscalated,
    state.slipEscalated,
    state.numbers,
    state.freeSince,
    state.settings,
    state.coach.booking,
    state.health?.remindBookAt,
    state.bestStreakDays,
    state.beliefTest?.remindEvening,
    state.events,
    state.evening?.slots,
    state.slips.length,
    state.slipLastAt,
    state.checkIns.length,
    state.checkinFrequency,
    state.checkinDailyUntil,
    state.goodThingsDaily.length,
    state.firsts,
    state.datingTips,
    state.checkDone,
    state.morningScriptAfter14,
    state.eveningPlan,
    state.relapsePlan,
    state.thoughts.length,
    state.values.length,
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
    let handled: string | undefined;
    const open = (r: Notifications.NotificationResponse | null) => {
      const request = r?.notification?.request;
      const data = request?.content?.data;
      if (!request || !data || typeof data.route !== 'string' || !(routes.has(data.route) || ALLOWED.some((re) => re.test(data.route as string)))) return;
      const id = `${request.identifier}:${r.notification.date}`;
      if (id === handled) return;
      handled = id;
      if (typeof data.full === 'string' && data.full) setBanner(data.full);
      router.push(data.route as Href);
      // Consume the tap only once, even across restarts.
      try {
        Notifications.clearLastNotificationResponse();
      } catch {
        // The native response cache may be unavailable.
      }
    };
    const sub = Notifications.addNotificationResponseReceivedListener(open);
    try {
      open(Notifications.getLastNotificationResponse());
    } catch {
      // The live listener still works if the cold-start cache is unavailable.
    }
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
