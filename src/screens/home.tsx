import { router, useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';

import { BadgeArt } from '@/components/badge-art';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { HeroArt } from '@/components/hero-art';
import { Icon } from '@/components/icon';
import { SosButton } from '@/components/sos-button';
import { Title, Txt } from '@/components/text';
import { env } from '@/config/env';
import { after, app, support } from '@/content';
import { dev, pending } from '@/content/app-strings';
import { useToast } from '@/components/toast';
import { useDevTap, useDevTapKeyed } from '@/hooks/use-dev-tap';
import { devActions } from '@/store/dev-actions';
import { useNow } from '@/hooks/use-now';
import { fill, reasonsStrip } from '@/logic/copy';
import { dayStatus, timeUntil, type ProgramDay } from '@/logic/program';
import { localDateKey, parseClock, DAY } from '@/logic/time';
import { pendingMilestones } from '@/logic/timeline';
import { getState, useApp } from '@/store';
import { derive } from '@/store/derived';
import { radius, shadows, spacing, useColors } from '@/theme';

import { DAYS, dayMinutes } from './lesson/steps';

const formatDate = (ts: number, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(undefined, opts).format(ts);

function Ring({ done }: { done: number }) {
  const c = useColors();
  const r = 25.5;
  const len = 2 * Math.PI * r;
  return (
    <View style={{ width: 56, height: 56 }} accessible accessibilityLabel={fill(app.homeProgram.progress, { 'days done': done })}>
      <Svg width={56} height={56} viewBox="0 0 56 56" style={{ transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={28} cy={28} r={r} fill="none" stroke={c.border} strokeWidth={5} />
        <Circle cx={28} cy={28} r={r} fill="none" stroke={c.win} strokeWidth={5} strokeLinecap="round" strokeDasharray={`${(len * done) / 7} ${len}`} />
      </Svg>
      <View style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' }}>
        <Txt variant="label" style={{ fontVariant: ['tabular-nums'] }}>
          {fill(app.homeProgram.progress, { 'days done': done })}
        </Txt>
      </View>
    </View>
  );
}

function DayStrip({ current, now, onDevOpen }: { current: ProgramDay; now: number; onDevOpen: (d: ProgramDay) => void }) {
  const c = useColors();
  const program = useApp((s) => derive(s, now).program);
  const devTap = useDevTapKeyed<ProgramDay>(onDevOpen);
  const tap = (d: ProgramDay, locked: boolean) => (locked ? devTap(d) : router.push(`/day/${d}`));
  return (
    <Card style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: spacing.sm }}>
      {([1, 2, 3, 4, 5, 6, 7] as ProgramDay[]).map((d) => {
        const st = dayStatus(d, program, now);
        const label = fill(st.kind === 'done' ? pending.a11y.dayDone : d === current ? pending.a11y.dayToday : pending.a11y.dayLocked, { N: d });
        return (
          <Pressable
            key={d}
            onPress={() => tap(d, st.kind !== 'open' && st.kind !== 'done')}
            accessibilityRole="button"
            accessibilityLabel={label}
            hitSlop={4}
            style={{ alignItems: 'center', minWidth: 40, minHeight: 44, justifyContent: 'center' }}
          >
            {st.kind === 'done' ? (
              <BadgeArt earned size={36} />
            ) : (
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: d === current ? 2 : 0,
                  borderColor: c.primary,
                  backgroundColor: d === current ? c.surface : c.surfaceSunk,
                }}
              >
                {d === 7 && st.kind !== 'open' ? (
                  <Icon name="lock" size={16} color={c.textMuted} />
                ) : (
                  <Txt variant="label" style={{ color: d === current ? c.primary : c.textMuted }}>
                    {d}
                  </Txt>
                )}
              </View>
            )}
          </Pressable>
        );
      })}
    </Card>
  );
}

function ProgramHome({ now, onDevOpen }: { now: number; onDevOpen: (d: ProgramDay) => void }) {
  const c = useColors();
  const s = useApp((x) => x);
  const d = derive(s, now);
  const day = d.current ?? 7;
  const st = dayStatus(day, d.program, now);
  const card = app.dayCards.find((x) => x.day === day)!;
  const started = (s.program.stepReached[day] ?? 0) > 0;
  const strip = reasonsStrip(s.reasons, app.homeProgram.reasonsTwo, app.homeProgram.reasonsOne);
  const wait = st.kind === 'waiting' ? timeUntil(st.opensAt, now) : null;
  const lockedTap = useDevTap(() => onDevOpen(day));

  return (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flex: 1 }}>
          <Title>{fill(app.homeProgram.header, { 'current day': day })}</Title>
          <Txt variant="callout" tone="soft">
            {formatDate(now, { weekday: 'long', day: 'numeric', month: 'long' })}
          </Txt>
        </View>
        <Ring done={d.daysDone} />
      </View>
      {day > 0 ? <DayStrip current={day} now={now} onDevOpen={onDevOpen} /> : null}

      <View style={{ backgroundColor: c.surface, borderRadius: radius.xl, borderCurve: 'continuous', overflow: 'hidden', boxShadow: shadows.raised }}>
        <HeroArt />
        <View style={{ padding: spacing.md, gap: spacing.xs }}>
          <Pressable onPress={() => router.push(`/day/${day}`)} accessibilityRole="button">
            <Txt variant="heading">{card.title}</Txt>
            <Txt variant="callout" tone="soft">
              {card.line}
            </Txt>
          </Pressable>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
            <Icon name="clock" size={16} color={c.textMuted} />
            <Txt variant="caption" tone="muted">
              {fill(app.homeProgram.todayMeta, { steps: DAYS[day].length, minutes: dayMinutes(day) })}
            </Txt>
          </View>
          <View style={{ marginTop: spacing.xs }}>
            {wait ? (
              <Pressable onPress={lockedTap} accessibilityRole="text">
                <Button title={fill(app.homeProgram.locked, { N: day, hours: wait.hours, minutes: wait.minutes })} disabled variant="secondary" />
              </Pressable>
            ) : (
              <Button
                title={started ? app.homeProgram.keepGoing : fill(app.homeProgram.start, { N: day })}
                onPress={() => router.push(`/lesson/${day}`)}
              />
            )}
          </View>
        </View>
      </View>

      {strip ? (
        <View style={{ marginRight: 120, padding: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radius.md, backgroundColor: c.winSoft, flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
          <Icon name="heart" size={20} color={c.winIcon} />
          <Txt variant="callout" style={{ color: c.onWinSoft, flex: 1 }}>
            {strip}
          </Txt>
        </View>
      ) : null}
    </>
  );
}

function AfterHome({ now }: { now: number }) {
  const c = useColors();
  const s = useApp((x) => x);
  const d = derive(s, now);
  const checkedIn = s.checkIns.some((x) => x.date === localDateKey(now));
  const drink = parseClock(s.numbers?.drinkingTime);
  const minutesNow = new Date(now).getHours() * 60 + new Date(now).getMinutes();
  const evening = drink !== null && minutesNow >= drink - 120 && minutesNow < drink;
  const checkInDays = [14, 30, 90];
  const nextCheck = s.freeSince !== undefined ? checkInDays.map((n) => s.freeSince! + (n - 7) * DAY).find((t) => t > now) : undefined;

  return (
    <>
      <Title>{d.daysFree === 0 ? after.progress.days.zero : fill(app.homeAfter.header, { 'day X': d.daysFree })}</Title>
      <Card style={{ gap: spacing.sm }}>
        <Txt variant="bodyStrong">{checkedIn ? app.homeAfter.checkInDone : app.homeAfter.checkIn}</Txt>
        {!checkedIn ? <Button title={app.homeAfter.checkInButton} onPress={() => router.push('/check-in')} /> : null}
      </Card>
      {evening ? (
        <Card tone="win" style={{ gap: spacing.sm }}>
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {app.homeAfter.evening}
          </Txt>
          <Button title={after.tools.rows.sos.action} icon="play" variant="secondary" onPress={() => router.push('/script?kind=trigger')} />
        </Card>
      ) : null}
      <Card style={{ gap: spacing.xs }}>
        <Txt variant="label" tone="soft">
          {support.coach.card.title}
        </Txt>
        <Txt variant="heading">{env.coachName}</Txt>
        {nextCheck ? (
          <Txt variant="callout" tone="soft">
            {fill(support.coach.card.nextCheckIn, { date: formatDate(nextCheck, { day: 'numeric', month: 'long' }) })}
          </Txt>
        ) : null}
        <Button title={support.coach.card.button} icon="message" variant="secondary" onPress={() => router.push('/coach')} />
        <Txt variant="caption" tone="muted">
          {support.coach.card.smallPrint}
        </Txt>
      </Card>
      {d.nextWin ? (
        <Card tone="tint" style={{ gap: spacing.sm }}>
          <Txt variant="bodyStrong" style={{ color: c.onPrimaryTint }}>
            {fill(app.homeAfter.health, { N: d.nextWin.inDays })}
          </Txt>
          <Button title={app.homeAfter.healthButton} variant="secondary" onPress={() => router.push('/timeline')} />
        </Card>
      ) : null}
    </>
  );
}

export function Home() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const now = useNow();
  const afterMode = useApp((s) => s.program.completedAt[7] !== undefined);
  const [toast, showToast] = useToast();
  const devOpen = (d: ProgramDay) => {
    devActions.openDay(d);
    showToast(fill(dev.opened, { N: d }));
  };

  // Milestone screens open the first time the app is opened after the milestone.
  useFocusEffect(
    useCallback(() => {
      const s = getState();
      const d = derive(s, Date.now());
      if (!d.afterMode) return;
      const due = pendingMilestones(d.bestStreak, s.milestonesSeen);
      if (due.length) router.push(`/milestone?day=${due[0]}`);
    }, []),
  );

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, paddingBottom: 120, gap: spacing.md }}>
        {afterMode ? <AfterHome now={now} /> : <ProgramHome now={now} onDevOpen={devOpen} />}
      </ScrollView>
      <SosButton />
      {toast}
    </View>
  );
}
