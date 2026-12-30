/** Local notifications only (expo-notifications). No push tokens, no server. */
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { env } from '@/config/env';
import { pending as pendingStrings } from '@/content/app-strings';
import { after, exercises, generated } from '@/content';
import { planExerciseNotifications } from '@/logic/exercise-notify';
import { planNotifications, type PlanInput } from '@/logic/notify-plan';
import { applyCap, type CapResult } from '@/logic/push-cap';
import { myPlanFromEvening, programDayNumber } from '@/logic/exercises';
import { recentPlannedDates } from '@/logic/checkin-plan';
import { entryDueAt, SCHEDULE } from '@/logic/schedule';
import { finishedAt, freeDaysSince, originalRunAnchor } from '@/logic/schedule-data';
import { atClock, DAY, localDateKey, parseClock } from '@/logic/time';
import { ONGOING_COPY } from '@/screens/ongoing';
import { daysFree, totalFreeDays } from '@/logic/streak';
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

/** The after-Day-7 context for the plan (frequency, runs, firsts, exercises due this week). */
function afterContext(s: AppState, now: number): NonNullable<PlanInput['after']> | undefined {
  const day7 = s.program.completedAt[7];
  if (day7 === undefined || s.freeSince === undefined) return undefined;
  const anchor = originalRunAnchor(s) ?? day7;
  const programDay = programDayNumber(day7, now);
  const ctx = { now, programDay, freeFromFirstRun: freeDaysSince(anchor, now), freeCurrentRun: daysFree({ freeSince: s.freeSince }, now) };
  const wake = parseClock(s.numbers?.wakeTime) ?? 7 * 60;
  const exercises = SCHEDULE.filter((e) => e.id !== 'check-28' && e.id !== 'check-84')
    .map((e) => ({ e, due: entryDueAt(e, ctx) }))
    .filter(({ e, due }) => due !== undefined && now - due < DAY && finishedAt(s, e).every((t) => t < due!))
    .map(({ e, due }) => ({ key: e.key, at: atClock(due!, wake + 60), name: ONGOING_COPY[e.id as keyof typeof ONGOING_COPY].name, minutes: e.minutes, route: `/ongoing/${e.id}${e.preselect ? '?item=first' : ''}` }));
  const streak = { freeSince: s.freeSince, bankedFreeDays: s.bankedFreeDays, bestStreakDays: s.bestStreakDays };
  const planned = recentPlannedDates(
    { now, chosen: s.checkinFrequency, slipLastAt: s.slipLastAt, dailyUntil: s.checkinDailyUntil, drinkDays: s.numbers?.drinkDays, programDayAt: (t) => programDayNumber(day7, t) },
    day7 + DAY,
  ).filter((d) => d < localDateKey(now));
  const lastGood = s.goodThingsDaily[s.goodThingsDaily.length - 1];
  return {
    freeSince: s.freeSince,
    firstRunAnchor: anchor,
    totalFreeDays: totalFreeDays(streak, now),
    hasSlipped: s.slips.length > 0,
    drinkDays: s.numbers?.drinkDays,
    slips: s.slips.map((x) => x.at),
    datingTips: s.datingTips,
    checkDone: s.checkDone,
    events: s.events,
    firsts: s.firsts,
    exercises,
    plannedBefore: planned,
    checkInDates: new Set(s.checkIns.map((c) => c.date)),
    chosen: s.checkinFrequency,
    slipLastAt: s.slipLastAt,
    dailyUntil: s.checkinDailyUntil,
    lastCheckInAt: s.checkIns.length ? new Date(`${s.checkIns[s.checkIns.length - 1].date}T12:00:00`).getTime() : undefined,
    myPlan: myPlanFromEvening(s.evening) ?? s.eveningPlan,
    morningScriptOn: s.morningScriptAfter14,
    lastGoodThing: lastGood && now - lastGood.at < 7 * DAY ? lastGood.text : undefined,
  };
}

const startOfDay = (t: number) => atClock(t, 0);

/**
 * The pushes for the next days after the 2-a-day cap: `sent` are scheduled, `lost` lost their place
 * and become Home cards for their day. The day is arbitrated from its start so a decision never flips.
 */
export function capFor(s: AppState, now = Date.now()): CapResult {
  const planned = planAll(s, startOfDay(now));
  return applyCap(planned, { wake: parseClock(s.numbers?.wakeTime), bed: parseClock(s.numbers?.bedTime), day7DoneAt: s.program.completedAt[7] });
}

/** Pushes which lost their place today: Home shows each as a card for the day. */
export function lostToday(s: AppState, now = Date.now()) {
  const today = localDateKey(now);
  return capFor(s, now).lost.filter((n) => localDateKey(n.at) === today && /^(trigger-|eveningm-|morning-|goodmorning-|weekend-|win-|slip-)/.test(n.id));
}

export function planFor(s: AppState, now = Date.now()) {
  return capFor(s, now).sent.filter((n) => n.at > now).slice(0, 60);
}

function planAll(s: AppState, now: number) {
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
    coachCallAt: env.playBuild ? undefined : s.coach.booking?.at,
    healthRemindAt: s.health?.remindBookAt,
    moneyFor: (d) => formatMoney(moneySaved(dpw, cost, s.bankedFreeDays + d), region.currency, region.locale),
    usualDrinkingTimeLabel: s.numbers?.drinkingTime,
    texts: { ...generated.push, anniversary: pendingStrings.anniversaryPush } as unknown as PlanInput['texts'],
    after: afterContext(s, now),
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
    firsts: s.firsts,
    texts: {
      first: generated.push.events[1].full,
      firstPrivate: generated.push.events[1].private,
      oneHour: exercises.beliefTest.oneHour.push,
      oneHourPrivate: exercises.beliefTest.oneHour.pushPrivate,
      event: exercises.plans.eventPush,
      eventPrivate: exercises.plans.eventPushPrivate,
      wave: exercises.evening.wavePush,
      wavePrivate: exercises.beliefTest.oneHour.pushPrivate,
    },
  });
  return [...planNotifications(input), ...extra].sort((a, b) => a.at - b.at);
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
