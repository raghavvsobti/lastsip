import { router, useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';

import { BadgeArt } from '@/components/badge-art';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon, TIMELINE_ICONS } from '@/components/icon';
import { PressableScale } from '@/components/pressable-scale';
import { SosButton } from '@/components/sos-button';
import { Txt } from '@/components/text';
import { healthArt, ThemeArt } from '@/components/theme-art';
import { ThemeWordmark } from '@/components/theme-logo';
import { useToast } from '@/components/toast';
import { env } from '@/config/env';
import { after, app, later, support } from '@/content';
import { dev, pending } from '@/content/app-strings';
import { useDevTap, useDevTapKeyed } from '@/hooks/use-dev-tap';
import { useNow } from '@/hooks/use-now';
import { frequencyOptionWord, pausedFrequency, plannedToday } from '@/logic/checkin-plan';
import { fill, reasonsStrip } from '@/logic/copy';
import { programDayNumber } from '@/logic/exercises';
import { courseFinished } from '@/logic/course';
import { inSlipWindow } from '@/logic/slip';
import { currentDay, dayStatus, timeUntil, type ProgramDay, type ProgramState } from '@/logic/program';
import { DAY, localDateKey, parseClock } from '@/logic/time';
import { pendingMilestones } from '@/logic/timeline';
import { getState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { dayLine, derive, programState } from '@/store/derived';
import { devActions } from '@/store/dev-actions';
import { shadows, spacing, useColors, useThemeId, useTypography } from '@/theme';

import { AfterCards } from './after-cards';
import { AfterExerciseCards, ProgramExerciseCards } from './exercises/home-cards';
import { lessonContext } from './lesson/context';
import { DoctorPlanCard } from './safety/doctor-plan-card';
import { MoveDay7Card } from './safety/move-day7-card';
import { isDrinkingDay } from '@/logic/money';
import { activeSteps, dayMinutes } from './lesson/steps';

const formatDate = (ts: number, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(undefined, opts).format(ts);

/** The arc reflects completed days only. The current day can still be locked. */
function ProgramHero({ done, day }: { done: number; day: ProgramDay }) {
  const id = useThemeId();
  const { radius } = useTypography();
  const { width, fontScale } = useWindowDimensions();
  const c = useColors();
  const heading = fill(app.homeProgram.header, { 'current day': day });
  const completed = fill(app.lessonList.progress, { done, total: 7 });
  const title = <Txt variant="display" accessibilityRole="header" style={{ flexShrink: 1 }}>{heading}</Txt>;
  const size = Math.max(112, Math.min(174, width - 80));
  const pulse = id === 'pulse';
  if (pulse || id === 'nocturne') {
    const stroke = pulse ? 12 : 4;
    const r = (size - stroke) / 2;
    const len = 2 * Math.PI * r;
    const inner = size - 2 * (stroke + 6);
    return (
      <View style={{ alignItems: 'center', gap: spacing.sm }}>
        {pulse && title}
        <View
          style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}
          accessible accessibilityRole="progressbar" accessibilityLabel={completed}
          accessibilityValue={{ min: 0, max: 7, now: done }}
        >
          <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
            <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c.surfaceSunk} strokeWidth={stroke} />
            {done > 0 && (
              <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={c.win}
                strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${(len * done) / 7} ${len}`} />
            )}
          </Svg>
          {pulse ? (
            <Txt variant="heading" tone="primary" numberOfLines={1} adjustsFontSizeToFit style={{ width: inner, textAlign: 'center' }}>
              {completed}
            </Txt>
          ) : <ThemeArt name="home" style={{ width: inner, height: inner, borderRadius: radius.full }} />}
        </View>
        {!pulse && title}
      </View>
    );
  }
  if (id === 'grove') {
    const stack = width / fontScale < 350;
    return (
      <View style={{ flexDirection: stack ? 'column' : 'row', gap: spacing.sm }}>
        <View style={{ flex: stack ? undefined : 1, backgroundColor: c.win, padding: spacing.md, borderRadius: radius.lg, justifyContent: 'center' }}>
          <Txt variant="title" accessibilityRole="header" style={{ color: c.onWinSoft, textAlign: 'center' }}>{heading}</Txt>
        </View>
        <ThemeArt name="home" style={{ flex: stack ? undefined : 1, minHeight: 136, borderRadius: radius.lg }} />
      </View>
    );
  }
  if (id === 'bloom') {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        <ThemeArt name="flower" style={{ width: 88, height: 88, borderRadius: radius.full }} />
        {title}
      </View>
    );
  }
  const editorial = id === 'sienna';
  const landscape = (
    <ThemeArt name="home" style={{ height: 156, width: '100%', borderRadius: editorial ? 0 : radius.lg }} />
  );
  return (
    <View style={{ gap: spacing.md }}>
      {editorial && title}
      {landscape}
      {!editorial && title}
    </View>
  );
}

function DayStrip({ current, program, now, onDevOpen }: {
  current: ProgramDay;
  program: ProgramState;
  now: number;
  onDevOpen: (d: ProgramDay) => void;
}) {
  const { radius } = useTypography();
  const c = useColors();
  const devTap = useDevTapKeyed<ProgramDay>(onDevOpen);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: -spacing.xs }}>
      {([1, 2, 3, 4, 5, 6, 7] as const).map((d) => {
        const st = dayStatus(d, program, now);
        const done = st.kind === 'done';
        const locked = !done && st.kind !== 'open';
        const label = fill(done ? pending.a11y.dayDone : locked ? pending.a11y.dayLocked : pending.a11y.dayToday, { N: d });
        return (
          <Pressable
            key={d}
            onPress={() => locked ? devTap(d) : router.push(`/day/${d}`)}
            disabled={locked && !env.devTools}
            accessibilityRole="button"
            accessibilityState={{ selected: d === current, disabled: locked && !env.devTools }}
            accessibilityLabel={label}
            style={({ pressed }) => ({ alignItems: 'center', flex: 1, minHeight: 48, justifyContent: 'center', opacity: pressed ? 0.65 : 1 })}
          >
            <View style={{ position: 'absolute', height: 2, left: d === 1 ? '50%' : 0, right: d === 7 ? '50%' : 0, backgroundColor: done ? c.win : c.border }} />
            {done ? <BadgeArt earned size={32} /> : (
              <View style={{
                width: 34, height: 34, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center',
                borderWidth: d === current ? 2 : 1, borderColor: d === current ? c.primary : c.border,
                backgroundColor: st.kind === 'open' ? c.primary : c.surface,
              }}>
                {d === 7 && locked ? <Icon name="lock" size={16} color={c.textMuted} /> : (
                  <Txt variant="label" numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.35} tone={locked ? 'muted' : 'onPrimary'}>{d}</Txt>
                )}
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

function WhyStrip({ reasons }: { reasons: string[] }) {
  const { radius } = useTypography();
  const c = useColors();
  const strip = reasonsStrip(reasons, app.homeProgram.reasonsTwo, app.homeProgram.reasonsOne);
  if (!strip) return null;
  return (
    <View style={{ alignSelf: 'flex-start', maxWidth: '100%', paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radius.lg, backgroundColor: c.winSoft, flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
      <Icon name="heart" size={20} color={c.winIcon} />
      <Txt variant="callout" style={{ color: c.onWinSoft, flex: 1 }}>
        {strip}
      </Txt>
    </View>
  );
}

/**
 * An active slip redo on the after-Day-7 Home: one card for Day 6, then Day 7 (12 hours later). It
 * reuses the approved day-card and Home button strings. The course view and the tab bar do not change.
 */
function RedoCard({ now }: { now: number }) {
  const c = useColors();
  const s = useApp((x) => x);
  if (!s.slipRedo) return null;
  const p = programState(s);
  const day = currentDay(p);
  if (day !== 6 && day !== 7) return null;
  const st = dayStatus(day, p, now);
  const card = app.dayCards.find((x) => x.day === day)!;
  const wait = st.kind === 'waiting' ? timeUntil(st.opensAt, now) : null;
  const started = (s.program.stepReached[day] ?? 0) > 0;
  return (
    <Card style={{ gap: spacing.sm, padding: spacing.lg }}>
      <Txt variant="heading" accessibilityRole="header">{card.title}</Txt>
      <Txt variant="body" tone="soft">{dayLine(card, s)}</Txt>
      {wait ? (
        <Txt variant="button" tone="soft" style={{ color: c.textSoft }}>{fill(app.homeProgram.locked, { N: day, hours: wait.hours, minutes: wait.minutes })}</Txt>
      ) : (
        <Button title={started ? app.homeProgram.keepGoing : fill(app.homeProgram.start, { N: day })} icon={st.kind === 'doctorLocked' ? 'shield' : 'play'} onPress={() => router.push(`/lesson/${day}`)} />
      )}
    </Card>
  );
}

function ProgramHome({ now, onDevOpen }: { now: number; onDevOpen: (d: ProgramDay) => void }) {
  const { radius } = useTypography();
  const c = useColors();
  const s = useApp((x) => x);
  const d = derive(s, now);
  const day = d.current ?? 7;
  const st = dayStatus(day, d.program, now);
  const card = app.dayCards.find((x) => x.day === day)!;
  const started = (s.program.stepReached[day] ?? 0) > 0;
  const wait = st.kind === 'waiting' ? timeUntil(st.opensAt, now) : null;
  const lockedTap = useDevTap(() => onDevOpen(day));
  const stepCount = activeSteps(day, lessonContext(s)).length;

  return (
    <>
      <Txt variant="caption" tone="soft">
        {formatDate(now, { weekday: 'long', day: 'numeric', month: 'long' })}
      </Txt>
      <ProgramHero done={d.daysDone} day={day} />

      {day > 0 ? <DayStrip current={day} program={d.program} now={now} onDevOpen={onDevOpen} /> : null}

      <Animated.View entering={FadeIn.duration(320)} style={{ backgroundColor: c.surface, borderRadius: radius.xl, borderCurve: 'continuous', overflow: 'hidden', boxShadow: shadows.raised }}>
        <PressableScale scaleTo={0.99} onPress={() => router.push(`/day/${day}`)} accessibilityRole="button" accessibilityLabel={`${card.title}. ${dayLine(card, s)} ${fill(app.homeProgram.todayMeta, { steps: stepCount, minutes: dayMinutes(day) })}`}>
          <View style={{ padding: spacing.lg, paddingBottom: spacing.sm, gap: spacing.xs }}>
            <Txt variant="title" style={{ fontSize: 26, lineHeight: 31 }}>
              {card.title}
            </Txt>
            <Txt variant="body" tone="soft">
              {dayLine(card, s)}
            </Txt>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
              <Icon name="clock" size={16} color={c.textMuted} />
              <Txt variant="caption" tone="muted" style={{ flex: 1 }}>
                {fill(app.homeProgram.todayMeta, { steps: stepCount, minutes: dayMinutes(day) })}
              </Txt>
            </View>
          </View>
        </PressableScale>
        <View style={{ padding: spacing.lg, paddingTop: spacing.sm }}>
          {wait ? (
            <Pressable onPress={lockedTap} accessibilityRole="text" accessibilityLabel={fill(app.homeProgram.locked, { N: day, hours: wait.hours, minutes: wait.minutes })}>
              <View style={{ minHeight: 56, padding: spacing.sm, borderRadius: radius.md, backgroundColor: c.surfaceSunk, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.xs }}>
                <Icon name="clock" size={18} color={c.textSoft} />
                <Txt variant="button" tone="soft" style={{ flexShrink: 1, fontVariant: ['tabular-nums'] }}>
                  {fill(app.homeProgram.locked, { N: day, hours: wait.hours, minutes: wait.minutes })}
                </Txt>
              </View>
            </Pressable>
          ) : (
            <Button title={started ? app.homeProgram.keepGoing : fill(app.homeProgram.start, { N: day })} icon={st.kind === 'doctorLocked' ? 'shield' : 'play'} onPress={() => router.push(`/lesson/${day}`)} />
          )}
        </View>
      </Animated.View>
      <DoctorPlanCard now={now} />
      <MoveDay7Card now={now} />
      <ProgramExerciseCards now={now} />
      <WhyStrip reasons={s.reasons} />
    </>
  );
}

function AfterHome({ now }: { now: number }) {
  const { radius } = useTypography();
  const c = useColors();
  const s = useApp((x) => x);
  const d = derive(s, now);
  const checkedIn = s.checkIns.some((x) => x.date === localDateKey(now));
  const day7At = s.program.completedAt[7];
  const planIn = { programDay: day7At !== undefined ? programDayNumber(day7At, now) : 8, chosen: s.checkinFrequency, slipLastAt: s.slipLastAt, dailyUntil: s.checkinDailyUntil, drinkDays: s.numbers?.drinkDays, now };
  const notPlanned = planIn.programDay > 30 && !plannedToday(planIn, new Date(now).getDay());
  const pausedFreq = pausedFrequency(planIn);
  const paused = pausedFreq ? frequencyOptionWord(pausedFreq, later.checkinFrequency.d31.options, later.checkinFrequency.d91.options) : null;
  const drink = parseClock(s.numbers?.drinkingTime);
  const minutesNow = new Date(now).getHours() * 60 + new Date(now).getMinutes();
  // Evening card on drinking days only ("It changes" or older saves: every day to Day 30, then Thu to Sat).
  const evening = drink !== null && minutesNow >= drink - 120 && minutesNow < drink && isDrinkingDay(s.numbers?.drinkDays, new Date(now).getDay(), d.daysFree);
  const nextCheck = s.freeSince !== undefined ? [14, 30, 90].map((n) => s.freeSince! + (n - 7) * DAY).find((t) => t > now) : undefined;
  const nextArtwork = d.nextWin && healthArt[d.nextWin.win.icon];
  const P = after.progress;
  const { width, fontScale } = useWindowDimensions();
  const stackStats = width < 360 || fontScale > 1.25;

  return (
    <>
      <Txt variant="caption" tone="soft">
        {formatDate(now, { weekday: 'long', day: 'numeric', month: 'long' })}
      </Txt>
      <WhyStrip reasons={s.reasons} />
      <RedoCard now={now} />
      <Animated.View entering={FadeIn.duration(320)} style={{ borderRadius: radius.xl, overflow: 'hidden', backgroundColor: c.surface, boxShadow: shadows.raised }}>
        <ThemeArt name="wave" style={{ width: '100%', height: 116 }} />
        <View style={{ padding: spacing.lg }}>
          <Txt variant="label" accessibilityRole="header" tone="primary">
            {inSlipWindow(s.slipLastAt, now) ? fill(later.homeAfterE.slipHeader, { 'total free days': d.totalFreeDays, 'day X': d.daysFree }) : d.daysFree === 0 ? P.days.zero : fill(app.homeAfter.header, { 'day X': d.daysFree })}
          </Txt>
          <Txt variant="bigNumber" numberOfLines={1} adjustsFontSizeToFit style={{ fontSize: 96, lineHeight: 100, letterSpacing: -3, color: c.text, fontVariant: ['tabular-nums'] }}>{d.daysFree}</Txt>
          <Txt variant="bodyStrong" style={{ color: c.textSoft, marginTop: -6 }}>
            {P.days.label}
          </Txt>
        </View>
        <View style={{ flexDirection: stackStats ? 'column' : 'row', gap: spacing.xs, paddingHorizontal: spacing.sm, paddingBottom: spacing.sm }}>
          {[
            { v: fill(P.money.value, { 'money saved': d.savedText }), l: P.money.label },
            { v: fill(P.drinks.value, { 'drinks not taken': d.drinksNotTaken }), l: P.drinks.label },
          ].map((x) => (
            <View key={x.l} style={{ flex: stackStats ? undefined : 1, padding: spacing.md, borderRadius: radius.md, backgroundColor: c.hero }}>
              <Txt variant="bodyStrong" style={{ color: c.onHero, fontSize: 18, fontVariant: ['tabular-nums'] }} numberOfLines={1} adjustsFontSizeToFit>
                {x.v}
              </Txt>
              <Txt variant="caption" style={{ color: c.onHero }}>
                {x.l}
              </Txt>
            </View>
          ))}
        </View>
      </Animated.View>

      <Card style={{ gap: spacing.sm, padding: spacing.lg }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
          <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: checkedIn ? c.winSoft : c.primaryTint, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={checkedIn ? 'check' : 'message'} color={checkedIn ? c.winIcon : c.primary} />
          </View>
          <Txt variant="bodyStrong" style={{ flex: 1 }}>
            {checkedIn ? app.homeAfter.checkInDone : notPlanned ? later.checkinFrequency.anyTime : app.homeAfter.checkIn}
          </Txt>
        </View>
        {!checkedIn ? <Button title={notPlanned ? later.checkinFrequency.anyTimeButton : app.homeAfter.checkInButton} onPress={() => router.push('/check-in')} /> : null}
        {paused && !checkedIn ? (
          <PressableScale scaleTo={0.98} accessibilityRole="button" onPress={() => actions.setCheckinFrequency('daily')}>
            <Txt variant="callout" tone="primary">
              {fill(later.checkinFrequency.backToDaily, { frequency: paused })}
            </Txt>
          </PressableScale>
        ) : null}
      </Card>

      <AfterCards now={now} />

      {evening ? (
        <Card tone="win" style={{ gap: spacing.sm, padding: spacing.lg }}>
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {app.homeAfter.evening}
          </Txt>
          <Button title={after.tools.rows.sos.action} icon="play" variant="secondary" onPress={() => router.push('/script?kind=trigger')} />
        </Card>
      ) : null}

      <AfterExerciseCards now={now} />

      {d.nextWin ? (
        <PressableScale
          scaleTo={0.98}
          onPress={() => router.push('/timeline')}
          accessibilityRole="button"
          style={{
            flexDirection: stackStats ? 'column' : 'row', gap: spacing.md,
            alignItems: stackStats ? 'flex-start' : 'center',
            padding: spacing.lg, borderRadius: radius.lg, backgroundColor: c.primaryTint,
          }}
        >
          {nextArtwork ? (
            <ThemeArt name={nextArtwork} style={{ width: 60, height: 60, borderRadius: radius.md }} />
          ) : (
            <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: c.surface, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={TIMELINE_ICONS[d.nextWin.win.icon] ?? 'heart'} color={c.primary} />
            </View>
          )}
          <View style={{ flex: stackStats ? undefined : 1, gap: spacing.xxs }}>
            <Txt variant="bodyStrong" style={{ color: c.onPrimaryTint }}>
              {fill(app.homeAfter.health, { N: d.nextWin.inDays })}
            </Txt>
            <Txt variant="callout" style={{ color: c.onPrimaryTint }}>
              {fill(d.nextWin.win.text, { 'money saved': d.savedText })}
            </Txt>
            <Txt variant="label" tone="primary">
              {app.homeAfter.healthButton}
            </Txt>
          </View>
        </PressableScale>
      ) : null}

      {!env.playBuild ? <>
      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg }}>
        <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: c.winSoft, alignItems: 'center', justifyContent: 'center' }}>
          <Txt variant="heading" style={{ color: c.onWinSoft }}>
            {env.coachName.charAt(0)}
          </Txt>
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Txt variant="caption" tone="soft">
            {support.coach.card.title}
          </Txt>
          <Txt variant="bodyStrong">{env.coachName}</Txt>
          {nextCheck ? (
            <Txt variant="caption" tone="muted">
              {fill(support.coach.card.nextCheckIn, { date: formatDate(nextCheck, { day: 'numeric', month: 'long' }) })}
            </Txt>
          ) : null}
        </View>
        <Pressable onPress={() => router.push('/coach')} accessibilityRole="button" accessibilityLabel={support.coach.card.button} hitSlop={8} style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="message" color={c.onPrimary} />
        </Pressable>
      </Card>
      <Txt variant="caption" tone="muted" style={{ paddingHorizontal: spacing.xs }}>
        {support.coach.card.smallPrint}
      </Txt>
      </> : null}
    </>
  );
}

export function Home() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const now = useNow();
  const afterMode = useApp((s) => courseFinished(s.program));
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
      const due = pendingMilestones(d.bestStreak, s.milestonesSeen, { total: d.totalFreeDays, slipped: d.hasSlipped });
      if (due.length) router.push(`/milestone?day=${due[0]}`);
    }, []),
  );

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <ScrollView contentContainerStyle={{ width: '100%', maxWidth: 640, alignSelf: 'center', padding: spacing.lg, paddingTop: insets.top + spacing.sm, paddingBottom: 120, gap: spacing.md }}>
        <ThemeWordmark />
        {afterMode ? <AfterHome now={now} /> : <ProgramHome now={now} onDevOpen={devOpen} />}
      </ScrollView>
      <SosButton />
      {toast}
    </View>
  );
}
