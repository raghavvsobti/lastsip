/** Local notifications only (expo-notifications). No push tokens, no server. */
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { env } from '@/config/env';
import { after, exercises, generated } from '@/content';
import { planExerciseNotifications } from '@/logic/exercise-notify';
import { planNotifications, type PlanInput } from '@/logic/notify-plan';
import { addDays, dateStart } from '@/logic/day7';
import { programState } from '@/store/derived';
import type { AppState } from '@/store/state';
import { formatMoney, moneySaved } from '@/logic/money';
import { currentRegion } from '@/config/countries';

const CHANNEL = 'reminders';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function ensurePermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      // NOT IN APPROVED COPY: Android channel name shown in system settings (docs/CONTENT.md).
      name: 'Reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PRIVATE,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.granted;
}

export function planFor(s: AppState, now = Date.now()) {
  const region = currentRegion();
  const dpw = s.numbers?.drinksPerWeek ?? 0;
  const cost = s.numbers?.costPerDrink ?? 0;
  const input: PlanInput = {
    now,
    program: programState(s),
    privateNotifications: s.settings.privateNotifications,
    reminders: s.settings.reminders,
    times: s.numbers,
    freeSince: s.freeSince,
    bestStreakDays: s.bestStreakDays,
    doctorRemindLaterAt: s.doctor.remindLaterAt,
    recentStopUntil: s.alreadyStopped && s.stopDate ? dateStart(addDays(s.stopDate, 8)) - 1 : undefined,
    coachCallAt: s.coach.booking?.at,
    healthRemindAt: s.health?.remindBookAt,
    moneyFor: (d) => formatMoney(moneySaved(dpw, cost, s.bankedFreeDays + d), region.currency, region.locale),
    usualDrinkingTimeLabel: s.numbers?.drinkingTime,
    texts: generated.push as unknown as PlanInput['texts'],
    healthWinDays: after.healthWins.map((w) => w.days),
    coachName: env.coachName,
  };
  const pregnancy = input.program.pregnancy ?? 'none';
  const words = exercises.beliefTest.words as Record<string, string>;
  const extra = planExerciseNotifications({
    now,
    privateNotifications: s.settings.privateNotifications,
    drinkingTime: s.numbers?.drinkingTime,
    day2DoneAt: s.program.completedAt[2],
    remindEvening: s.beliefTest?.remindEvening,
    pregnant: pregnancy !== 'none',
    beliefWord: words[s.beliefTest?.belief ?? 'relax'] ?? words.relax,
    day7DoneAt: s.program.completedAt[7],
    waveSlot: s.evening?.slots.find((x) => x.isWave && x.activity.trim()),
    events: s.events,
    texts: {
      oneHour: exercises.beliefTest.oneHour.push,
      oneHourPrivate: exercises.beliefTest.oneHour.pushPrivate,
      event: exercises.plans.eventPush,
      eventPrivate: exercises.plans.eventPushPrivate,
      wave: exercises.evening.wavePush,
      wavePrivate: exercises.beliefTest.oneHour.pushPrivate,
    },
  });
  return [...planNotifications(input), ...extra].sort((a, b) => a.at - b.at).slice(0, 60);
}

// Serialise native writes so a late schedule cannot recreate private reminders
// after a settings change or account deletion. Never queue a permission prompt.
let revision = 0;
let pending = Promise.resolve();

function enqueue(task: () => Promise<void>) {
  const result = pending.then(task);
  pending = result.catch(() => undefined);
  return result;
}

/** Cancels every scheduled notification and schedules the current plan. */
export async function reschedule(s: AppState): Promise<void> {
  // Ask for permission only once Day 0 is done, when reminders start to matter.
  const current = ++revision;
  if (s.program.completedAt[0] === undefined || !(await ensurePermission())) return;
  await enqueue(async () => {
    if (current !== revision) return;
    await Notifications.cancelAllScheduledNotificationsAsync();
    for (const n of planFor(s)) {
      if (current !== revision) return;
      await Notifications.scheduleNotificationAsync({
        identifier: n.id,
        content: { body: n.body, data: { full: n.full, route: n.route }, sound: false },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: new Date(n.at), channelId: CHANNEL },
      });
    }
  });
}

export async function cancelAll(): Promise<void> {
  ++revision;
  await enqueue(async () => {
    // A missing native capability must not prevent the other cleanup steps.
    await Promise.allSettled([
      Notifications.cancelAllScheduledNotificationsAsync(),
      Notifications.dismissAllNotificationsAsync(),
      Promise.resolve().then(() => Notifications.clearLastNotificationResponse()),
    ]);
  });
}
