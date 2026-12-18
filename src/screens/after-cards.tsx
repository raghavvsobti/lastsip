/**
 * Home cards after Day 7 (workstream E): the slip plan and resume cards, Day 8 and 9, the first
 * weekend, the week-2 and dream cards, missed check-ins, firsts, story, Thought check re-offer and
 * the monthly cards. Rules: src/logic/home-cards.ts, src/logic/monthly.ts. Copy: src/content/after-day7.ts.
 */
import { router, type Href } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Txt } from '@/components/text';
import { after, exercises, exercisesE, later } from '@/content';
import { fill } from '@/logic/copy';
import { dayCard, day9YesterdayLine, dreamWordYesterday, firstWeekend, missedCardAllowed, showsDream, showsFirstsNoDate, showsStory, showsWeek2, thoughtReoffer } from '@/logic/home-cards';
import { guideInviteDue, mentorInviteDue } from '@/logic/guide';
import { monthlyOnHome, newlyDue } from '@/logic/monthly';
import { recentPlannedDates, twoMissedInARow } from '@/logic/checkin-plan';
import { myPlanFromEvening, programDayNumber } from '@/logic/exercises';
import { showsSlipPlan24, showsSlipResume } from '@/logic/slip';
import { daysFree } from '@/logic/streak';
import { localDateKey, parseClock } from '@/logic/time';
import { lostToday } from '@/services/notifications';
import { useApp } from '@/store';
import { eActions } from '@/store/e-actions';
import { spacing, useColors } from '@/theme';

type Tone = 'surface' | 'tint' | 'win' | 'sos';
interface Btn {
  label: string;
  href?: Href;
  onPress?: () => void;
  secondary?: boolean;
}

function InfoCard({ title, lines = [], tone = 'surface', buttons = [], note }: { title?: string; lines?: string[]; tone?: Tone; buttons?: Btn[]; note?: string }) {
  const c = useColors();
  const fg = tone === 'tint' ? c.onPrimaryTint : tone === 'win' ? c.onWinSoft : tone === 'sos' ? c.onSosSoft : c.text;
  return (
    <Card tone={tone} style={{ gap: spacing.sm, padding: spacing.lg }}>
      {title ? (
        <Txt variant="bodyStrong" style={{ color: fg }}>
          {title}
        </Txt>
      ) : null}
      {lines.map((l) => (
        <Txt key={l} variant="callout" style={{ color: fg }}>
          {l}
        </Txt>
      ))}
      {note ? (
        <Txt variant="caption" style={{ color: fg }}>
          {note}
        </Txt>
      ) : null}
      <View style={{ gap: spacing.xs }}>
        {buttons.map((b, i) => (
          <Button key={b.label} title={b.label} size="md" variant={i === 0 && !b.secondary ? 'primary' : 'secondary'} onPress={() => { b.onPress?.(); if (b.href) router.push(b.href); }} />
        ))}
      </View>
    </Card>
  );
}

export function AfterCards({ now }: { now: number }) {
  const s = useApp((x) => x);
  const day7 = s.program.completedAt[7];
  const programDay = day7 !== undefined ? programDayNumber(day7, now) : undefined;
  const free = daysFree({ freeSince: s.freeSince }, now);
  const wakeMin = parseClock(s.numbers?.wakeTime);
  const done = s.homeCardsDone ?? {};
  const today = localDateKey(now);
  const slippedSinceDay7 = day7 !== undefined && s.slips.some((x) => x.at >= day7);
  const plan = myPlanFromEvening(s.evening) ?? s.eveningPlan;
  const vars = { 'usual drinking time': s.numbers?.drinkingTime ?? '', 'my plan': plan ?? '', 'support name': s.plan24?.supportName || s.supportPerson?.name || exercisesE.firsts.plan.helper };
  const cards: React.ReactNode[] = [];
  const close = (id: string) => () => eActions.closeCard(id);

  // Slip: the resume card (the day after the check stopped) and the 24-hour plan.
  if (showsSlipResume(s.slipResumeAt, now)) {
    const C = later.otherCards.slipResume;
    cards.push(<InfoCard key="slipResume" tone="tint" title={C.line} buttons={[{ label: C.button, href: '/slip?step=what' }]} />);
  }
  if (showsSlipPlan24(s.slipPlan24?.savedAt, now) && s.slipPlan24) {
    const P = s.slipPlan24;
    const nextTick = [P.morningThing].filter(Boolean);
    cards.push(<InfoCard key="slipPlan" tone="win" title={exercises.plan24.homeCard} lines={nextTick} buttons={[{ label: after.tools.rows.sleep.action, href: '/evening-plan' }]} />);
  }

  // Day 8 and Day 9.
  const dc = dayCard({ programDay, now, wakeMin, slippedSinceDay7, done });
  if (dc === 'day8' || dc === 'day9') {
    const C = dc === 'day8' ? later.day8Card : later.day9Card;
    const day8Date = day7 !== undefined ? localDateKey(day7 + 86_400_000) : '';
    const lines = [
      ...(dc === 'day9' && day9YesterdayLine(s.checkIns, day8Date) ? [later.day9Card.yesterday] : []),
      ...C.lines,
    ]
      .filter((l) => plan || !l.includes('[my plan]'))
      .map((l) => fill(l, vars));
    cards.push(<InfoCard key={dc} tone="tint" title={C.title} lines={lines} buttons={[{ label: C.play, href: '/sos' }, { label: C.gotIt, onPress: close(dc), secondary: true }]} />);
  }

  // First weekend free.
  const answered = s.firstWeekendMorning !== undefined || done.fwMorning !== undefined;
  const fw = firstWeekend({ day7DoneAt: day7, drinkDays: s.numbers?.drinkDays, now, wakeMin, done, answered });
  if (fw?.kind === 'plan') {
    const F = later.firstWeekendCard;
    const dateKey = localDateKey(fw.date);
    cards.push(
      <InfoCard
        key="fw"
        tone="win"
        title={F.title}
        lines={[F.intro, F.planLabel, ...F.steps.map((st, i) => `${i + 1}. ${fill(st, vars)}`)]}
        buttons={[
          { label: F.buttons[0], href: '/ongoing/firsts?item=first-weekend' },
          { label: F.buttons[1], href: `/ongoing/event-planner?item=date:${dateKey}`, secondary: true },
          { label: F.buttons[2], onPress: close('fw'), secondary: true },
        ]}
      />,
    );
  } else if (fw?.kind === 'morning') {
    cards.push(<InfoCard key="fwMorning" tone="win" title={later.firstWeekendCard.morning.question} buttons={[{ label: after.tools.rows.sleep.action, href: '/first-weekend' }]} />);
  }

  // Week 2 and dreams.
  if (showsWeek2(programDay, done)) {
    const W = later.week2Card;
    cards.push(
      <InfoCard
        key="w2"
        tone="tint"
        title={W.title}
        lines={W.lines}
        buttons={[
          { label: W.buttons[0], onPress: close('w2') },
          { label: W.buttons[1], href: '/ongoing/urge-surf', secondary: true },
          // The first few weeks, honestly (6.3e) lives in Tools.
          { label: W.link, href: '/tools', secondary: true },
        ]}
      />,
    );
  }
  const dreamTexts = [...s.goodThingsDaily, ...s.coach.messages.filter((m) => m.from === 'me').map((m) => ({ text: m.text, at: m.at }))];
  if (showsDream({ freeDays: free, done, dreamWordYesterday: dreamWordYesterday(dreamTexts, now) })) {
    const D = later.dreamCard;
    cards.push(<InfoCard key="w3" tone="surface" title={D.title} lines={[D.body]} buttons={[{ label: D.buttons[0], href: '/monthly/m7' }, { label: D.buttons[1], onPress: close('w3'), secondary: true }]} />);
  }

  // Missed check-ins (before Day 90), or the plan if things go wrong (from Day 90).
  if (programDay !== undefined && s.checkIns.length > 0 && missedCardAllowed(done, now)) {
    const planned = recentPlannedDates(
      { now, chosen: s.checkinFrequency, slipLastAt: s.slipLastAt, dailyUntil: s.checkinDailyUntil, drinkDays: s.numbers?.drinkDays, programDayAt: (t) => programDayNumber(day7!, t) },
      (day7 ?? now) + 86_400_000,
    ).filter((d) => d < today);
    if (twoMissedInARow(planned, new Set(s.checkIns.map((x) => x.date)))) {
      if (programDay >= 90) {
        cards.push(<InfoCard key="o11" title={exercisesE.relapsePlan.title} buttons={[{ label: after.tools.rows.sleep.action, href: '/ongoing/relapse-plan', onPress: close('missed') }]} />);
      } else {
        const M = later.otherCards.missed;
        cards.push(<InfoCard key="missed" title={M.line} buttons={[{ label: M.buttons[0], href: '/check-in', onPress: close('missed') }, { label: M.buttons[1], href: '/coach', onPress: close('missed'), secondary: true }]} />);
      }
    }
  }

  if (showsFirstsNoDate({ now, undated: s.firsts.filter((f) => f.date === null && !f.outcome).length, done })) {
    const F = later.otherCards.firstsNoDate;
    cards.push(<InfoCard key="firsts" title={F.line} buttons={[{ label: F.button, href: '/ongoing/firsts', onPress: close(`firsts-${today.slice(0, 7)}`) }]} />);
  }
  if (showsStory(free, done, Boolean(s.story))) {
    const T = later.otherCards.story;
    cards.push(<InfoCard key="story" tone="tint" title={T.line} buttons={[{ label: T.buttons[0], href: '/story' }, { label: T.buttons[1], onPress: close('story'), secondary: true }]} />);
  }
  // Guide invite at 180 free days and mentor invite at 365 (rules in src/logic/guide.ts).
  const checkInDates = s.checkIns.map((x) => x.date);
  const isGuide = s.guide?.status === 'active' || s.guide?.status === 'training';
  if (guideInviteDue({ freeDays: free, checkInDates, crisisOpenedAt: s.crisisOpenedAt, invite: s.guideInvite, now, alreadyGuide: isGuide })) {
    const G = later.guideInvite;
    cards.push(<InfoCard key="guide" tone="tint" title={G.title} lines={[G.paragraphs[0]]} buttons={[{ label: G.buttons[0], href: '/guide-invite' }, { label: G.buttons[1], onPress: () => eActions.setGuideInvite({ shownAt: Date.now(), notNowAt: Date.now(), count: (s.guideInvite?.count ?? 0) + 1 }), secondary: true }]} />);
  } else if (mentorInviteDue({ freeDays: free, checkInDates, crisisOpenedAt: s.crisisOpenedAt, invite: s.mentorInvite, now, accepted: s.mentorInterestAt !== undefined })) {
    const M = later.mentorInvite;
    cards.push(<InfoCard key="mentor" tone="tint" title={M.title} lines={[M.paragraphs[0]]} buttons={[{ label: M.buttons[0], href: '/mentor' }, { label: M.buttons[1], onPress: () => eActions.setMentorInvite({ shownAt: Date.now(), notNowAt: Date.now() }), secondary: true }]} />);
  }
  const re = thoughtReoffer(free, done);
  if (re) {
    const T = later.otherCards.thought;
    cards.push(
      <InfoCard
        key="thought"
        title={T.title}
        lines={[T.body]}
        buttons={[
          { label: T.buttons[0], href: '/ongoing/thought-check?item=first', onPress: close(`thought-${re}`) },
          { label: T.buttons[1], onPress: close(`thought-${re}`), secondary: true },
        ]}
      />,
    );
  }

  // A push which lost its place today (the 2-a-day cap, spacing or quiet hours) becomes a card for the day.
  const lost = lostToday(s, now);
  const lostCards = lost.map((n) => <InfoCard key={`lost-${n.id}`} title={n.full} buttons={[{ label: after.tools.rows.sleep.action, href: n.route as Href }]} />);

  return (
    <>
      {cards}
      {lostCards}
      <MonthlyHomeCards now={now} free={free} />
    </>
  );
}

/** Monthly cards M4 to M12: the due card is marked shown when it first appears. */
function MonthlyHomeCards({ now, free }: { now: number; free: number }) {
  const s = useApp((x) => x);
  const input = { freeDays: free, now, shown: s.monthlyShown ?? {}, datingTips: s.datingTips, events: s.events, today: localDateKey(now) };
  const due = newlyDue(input);
  useEffect(() => {
    if (due) eActions.markShown('monthlyShown', due);
  }, [due]);
  const ids = monthlyOnHome(input);
  return (
    <>
      {ids.map((id) => {
        const m = later.monthlyCards.find((x) => x.id === id)!;
        return <InfoCard key={id} tone="surface" title={m.title} buttons={[{ label: after.tools.rows.sleep.action, href: `/monthly/${id}` }]} />;
      })}
    </>
  );
}
