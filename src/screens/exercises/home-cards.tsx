/**
 * Home cards from the exercises: the drink diary card and today's task (Days 0 to 7),
 * then after Day 7 "Tonight's plan", "Your 24-hour plan", "This week", the sleep log,
 * and the follow-ups for good things, events and problems.
 */
import { router, type Href } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon, type IconName } from '@/components/icon';
import { Txt } from '@/components/text';
import { after, exercises, later } from '@/content';
import { fill } from '@/logic/copy';
import {
  myPlanFromEvening,
  nextSlot,
  programDayNumber,
  showsDiaryCard,
  showsPlan24Card,
  sleepNight,
  sleepResult,
  type TaskDay,
} from '@/logic/exercises';
import { entryDueAt, idTime, SCHEDULE, scheduledExercise, type ScheduleEntry } from '@/logic/schedule';
import { daysFree } from '@/logic/streak';
import { DAY, localDateKey } from '@/logic/time';
import { ONGOING_COPY } from '@/screens/ongoing';
import { useApp } from '@/store';
import { spacing, useColors } from '@/theme';

import { TaskCard } from './common';

const OPEN = after.tools.rows.sleep.action;

function ActionCard({ icon, title, line, button, href, tone = 'surface' }: { icon: IconName; title: string; line?: string; button: string; href: Href; tone?: 'surface' | 'tint' | 'win' }) {
  const c = useColors();
  const fg = tone === 'tint' ? c.onPrimaryTint : tone === 'win' ? c.onWinSoft : c.text;
  return (
    <Card tone={tone} style={{ gap: spacing.sm, padding: spacing.lg }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
        <Icon name={icon} color={tone === 'surface' ? c.primary : fg} />
        <Txt variant="bodyStrong" style={{ flex: 1, color: fg }}>
          {title}
        </Txt>
      </View>
      {line ? (
        <Txt variant="callout" style={{ color: fg }}>
          {line}
        </Txt>
      ) : null}
      <Button title={button} size="md" variant="secondary" onPress={() => router.push(href)} />
    </Card>
  );
}

/** Days 0 to 7: the diary card, today's task, and any task carried over with "Do it today". */
export function ProgramExerciseCards({ now }: { now: number }) {
  const s = useApp((x) => x);
  const today = localDateKey(now);
  const done = s.program.completedAt;
  const lastDone = ([7, 6, 5, 4, 3, 2, 1, 0] as const).find((d) => done[d] !== undefined);
  const showTask = lastDone !== undefined && lastDone < 7 && done[(lastDone + 1) as TaskDay] === undefined;
  const carried = Object.entries(s.tasks)
    .filter(([d, t]) => t?.carriedToToday && localDateKey(t.answeredAt) === today && Number(d) !== lastDone)
    .map(([d]) => Number(d) as TaskDay);
  const diaryCard = showsDiaryCard({
    programDone: done[7] !== undefined,
    day0Done: done[0] !== undefined,
    loggedToday: s.diary.some((e) => localDateKey(e.loggedAt) === today),
    redo: s.slipRedo,
  });
  return (
    <>
      {diaryCard ? <ActionCard icon="pen" title={exercises.readiness.homeCard.line} button={exercises.readiness.homeCard.button} href="/diary" /> : null}
      {showTask ? <TaskCard day={lastDone} compact /> : null}
      {carried.map((d) => (
        <TaskCard key={d} day={d} compact />
      ))}
    </>
  );
}

/** After Day 7: plans, the weekly exercise and follow-ups. */
export function AfterExerciseCards({ now }: { now: number }) {
  const s = useApp((x) => x);
  const today = localDateKey(now);
  const day7 = s.program.completedAt[7];
  const programDay = day7 !== undefined ? programDayNumber(day7, now) : 0;
  const nowMinutes = new Date(now).getHours() * 60 + new Date(now).getMinutes();
  const slot = s.evening ? nextSlot(s.evening.slots, nowMinutes) : undefined;
  // The week-by-week schedule (content/exercises_v2.md): one exercise card a day, never two.
  const anchor = s.alreadyStopped && s.stopDate ? new Date(`${s.stopDate}T00:00:00`).getTime() : (s.promise?.signedAt ?? day7);
  const freeFirstRun = anchor !== undefined ? Math.max(0, Math.floor((now - anchor) / DAY)) : 0;
  const freeCurrentRun = daysFree({ freeSince: s.freeSince }, now);
  const ctx = { now, programDay: day7 !== undefined ? programDay : undefined, freeFromFirstRun: freeFirstRun, freeCurrentRun };
  const finished = (e: ScheduleEntry): number[] => {
    switch (e.id) {
      case 'good-things': return s.goodThings.map((g) => idTime(g.id));
      case 'firsts': return s.firsts.map((f) => idTime(f.id));
      case 'urge-surf': return s.urgeSurf.map((u) => u.at);
      case 'sleep-reset': return s.sleepReset ? [new Date(`${s.sleepReset.startedAt}T12:00:00`).getTime()] : [];
      case 'thought-check': return s.thoughts.map((t) => t.at);
      case 'event-planner': return s.events.filter((x) => !x.firstId).map((x) => idTime(x.id));
      case 'values-check': return s.values.map((v) => v.at);
      case 'problem-solver': return s.problems.map((p) => idTime(p.id));
      case 'decision-chain': return s.chains.map((c) => c.at);
      case 'look-back': return s.readinessHistory.map((r) => r.at);
      case 'check-28': return s.checkDone?.d28 ? [s.checkDone.d28] : [];
      case 'check-84': return s.checkDone?.d84 ? [s.checkDone.d84] : [];
      case 'relapse-plan': return s.relapsePlan?.at ? [Number(s.relapsePlan.at)] : [];
    }
  };
  const doneToday = (e: ScheduleEntry) => finished(e).some((t) => localDateKey(t) === today);
  const scheduled = scheduledExercise({
    ...ctx,
    doneAt: finished,
    dueAt: (e) => entryDueAt(e, ctx),
    slipsAt: s.slips.map((x) => x.at),
    chainsAt: s.chains.map((c) => c.at),
    exerciseDoneToday: SCHEDULE.some(doneToday),
  });
  const reset = s.sleepReset;
  const night = reset ? sleepNight(reset.startedAt, today) : 0;
  const loggedSleep = s.sleepLog.some((l) => l.date === today);
  const showSleepLog = Boolean(reset?.logOn) && !loggedSleep && s.sleepLog.length < 14 && night <= 14;
  const showSleepResult = reset !== undefined && s.sleepLog.length >= 14 && sleepResult(s.sleepLog) !== null && !loggedSleep;
  const startOfToday = new Date(now).setHours(0, 0, 0, 0);
  const goodThing = s.goodThings.find((g) => !g.reviewed && g.at < startOfToday);
  const tomorrow = localDateKey(startOfToday + 36 * 3600e3);
  // The day before and the morning of an event: its plan, ready (or ready to fill in).
  const eventToday = s.events.find((e) => e.outcome === null && e.date >= today && e.date <= tomorrow);
  const eventAfter = s.events.find((e) => e.date < today && e.outcome === null && e.plan);
  const problem = s.problems.find((p) => p.review === null && p.due <= today);
  const P = exercises.plan24;
  const E = exercises.evening;
  const activity = myPlanFromEvening(s.evening) ?? s.eveningPlan;
  return (
    <>
      {showsPlan24Card(s.plan24?.savedAt, now) ? (
        <ActionCard
          icon="shield"
          tone="win"
          title={P.homeCard}
          line={[activity && s.numbers?.drinkingTime ? fill(P.hardHourLine, { 'usual drinking time': s.numbers.drinkingTime, 'activity from the Day 6 plan': activity }) : null, s.plan24?.morningThing || null].filter(Boolean).join('\n') || undefined}
          button={OPEN}
          href="/evening-plan"
        />
      ) : null}
      {(programDay === 7 || programDay === 8) && slot ? (
        <ActionCard icon="moon" tone="tint" title={E.tonightCard} line={fill(E.slotLine, { time: slot.time, activity: slot.activity })} button={OPEN} href="/evening-plan" />
      ) : null}
      {programDay === 8 && !s.tasks[7] ? <TaskCard day={7} compact /> : null}
      {scheduled ? (
        <ActionCard
          icon="star"
          title={
            scheduled.id === 'check-28' || scheduled.id === 'check-84'
              ? fill(exercises.ongoingCommon.homeCard, { 'exercise name': later.day28.intro[scheduled.id === 'check-28' ? 'title28' : 'title84'], minutes: scheduled.minutes })
              : fill(exercises.ongoingCommon.homeCard, { 'exercise name': ONGOING_COPY[scheduled.id].name, minutes: scheduled.minutes })
          }
          button={OPEN}
          href={
            scheduled.id === 'check-28' ? '/day28-check' : scheduled.id === 'check-84' ? '/day28-check?kind=84' : (`/ongoing/${scheduled.id}${'preselect' in scheduled && scheduled.preselect ? '?item=first' : ''}` as Href)
          }
        />
      ) : null}
      {showSleepLog ? <ActionCard icon="bed" title={exercises.sleepReset.log.title} button={OPEN} href="/ongoing/sleep-log" /> : null}
      {showSleepResult ? <ActionCard icon="bed" title={exercises.sleepReset.result.title} button={OPEN} href="/ongoing/sleep-result" /> : null}
      {goodThing ? <ActionCard icon="star" title={fill(exercises.goodThings.review.title, { 'good thing': goodThing.title })} button={OPEN} href={`/ongoing/good-thing?item=${goodThing.id}`} /> : null}
      {eventToday ? <ActionCard icon="calendar" tone="tint" title={fill(exercises.eventPlanner.plan.title, { event: eventToday.type })} button={OPEN} href={`/ongoing/event-planner?item=${eventToday.id}`} /> : null}
      {eventAfter ? <ActionCard icon="calendar" title={fill(exercises.eventPlanner.after.question, { event: eventAfter.type })} button={OPEN} href={`/ongoing/event-after?item=${eventAfter.id}`} /> : null}
      {problem ? <ActionCard icon="pen" title={fill(exercises.problemSolver.review.question, { 'first step': problem.firstStep })} button={OPEN} href={`/ongoing/problem-review?item=${problem.id}`} /> : null}
    </>
  );
}
