import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Button } from '@/components/button';
import { Choice, Field, Reply } from '@/components/controls';
import { Icon } from '@/components/icon';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { after, days, later } from '@/content';
import { nightsByDate, programDayNumber, sleepFromRested, sleepRuleOutcome } from '@/logic/exercises';
import { TaskCheckBody } from '@/screens/exercises/task-check';
import { useNow } from '@/hooks/use-now';
import { twoHardInARow, frequencyScreen, threeCheckInDays, weeklyCheckInDay } from '@/logic/checkin-plan';
import { checkInOutcome, showsUnwellLink, type CheckInAnswers, type Cravings, type Mood, type Sleep } from '@/logic/checkin';
import { fill, stripSources } from '@/logic/copy';
import { daysBetween } from '@/logic/day7';
import { BODY_SIGNS, bodyTriage, showsBodyQuestion, type BodySign } from '@/logic/safety';
import { callHelpline } from '@/screens/safety/common';
import { DAY, localDateKey } from '@/logic/time';
import { getState, useApp } from '@/store';
import { actions, exercise } from '@/store/actions';
import { derive, stopDaysAgo } from '@/store/derived';
import { spacing, useColors, useTypography } from '@/theme';

const QUESTION_ICONS = ['smile', 'moon', 'wind', 'glass'] as const;
const MOODS: Mood[] = ['great', 'ok', 'hard'];
const SLEEPS: Sleep[] = ['well', 'ok', 'badly'];
const CRAVINGS: Cravings[] = ['none', 'few', 'strong'];

/** Daily check-in: four quick taps, one per screen. The first matching rule picks the reply. */
export default function CheckIn() {
  const { radius } = useTypography();
  const C = after.checkIn;
  const c = useColors();
  const now = useNow();
  const daysFree = useApp((s) => derive(s, now).daysFree);
  const params = useLocalSearchParams<{ body?: string }>();
  const bodyOnly = params.body === '1';
  // Question 0 "First, your body": program Days 8 to 10 (all routes; clinic stays count from
  // "I'm home"), and recent stoppers until 7 days after the stop date. Once a day.
  const [bodyStep, setBodyStep] = useState<'ask' | 'several' | 'one' | 'done'>(() => {
    const s = getState();
    const today = localDateKey(Date.now());
    const from = s.doctorPlan.outcome === 'clinic' && s.doctorPlan.homeAt ? Math.max(s.doctorPlan.homeAt, s.program.completedAt[7] ?? 0) : s.program.completedAt[7];
    const programDay = from !== undefined ? daysBetween(localDateKey(from), today) + 7 : undefined;
    const recent = s.alreadyStopped ? stopDaysAgo(s) : undefined;
    const answered = s.bodyChecks.some((b) => b.date === today);
    return !answered && (bodyOnly || showsBodyQuestion({ programDay, recentStopDaysAgo: recent })) ? 'ask' : 'done';
  });
  const [signs, setSigns] = useState<BodySign[]>([]);
  const [noneTicked, setNoneTicked] = useState(false);
  const B = after.bodyCheck;
  // Day 8: "Yesterday's task" (the 24-hour plan) comes before Question 1 of the first check-in.
  const [taskFirst, setTaskFirst] = useState(() => {
    const s = getState();
    return s.program.completedAt[7] !== undefined && !s.tasks[7] && s.checkIns.length === 0;
  });
  // Question 2 is skipped on days the sleep log is filled in.
  const [loggedRested] = useState(() => getState().sleepLog.find((l) => l.date === localDateKey(Date.now()))?.rested);
  const skipSleep = loggedRested !== undefined;
  const [q, setQ] = useState(0);
  const [a, setA] = useState<number[]>([]);
  // Question 5 (optional): one good thing from today. Saved to `goodThingsDaily[]`.
  const [goodThing, setGoodThing] = useState('');
  const [freq, setFreq] = useState<'d31' | 'd91' | null>(null);
  const [freqReply, setFreqReply] = useState<string | null>(null);
  const [freqStep, setFreqStep] = useState(false);
  // Intro and question wording from Day 31: "since [weekday of last check-in]".
  const [later31] = useState(() => {
    const s = getState();
    const d7 = s.program.completedAt[7];
    return d7 !== undefined && programDayNumber(d7, Date.now()) >= 31;
  });
  const [lastWeekday] = useState(() => {
    const last = getState().checkIns[getState().checkIns.length - 1];
    if (!last) return undefined;
    const [y, m, d] = last.date.split('-').map(Number);
    return new Intl.DateTimeFormat(undefined, { weekday: 'long' }).format(new Date(y, m - 1, d));
  });
  const [outcome, setOutcome] = useState<ReturnType<typeof checkInOutcome> | 'sosSigns' | null>(null);
  const [rotate] = useState(() => Math.floor(Math.random() * 3));
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  // Program day = days free + 7 (Day 8 is the first full day after Day 7).
  const unwellLink = showsUnwellLink(daysFree + 7);

  const submit = (answers: number[], good = '') => {
    const value: CheckInAnswers = {
      mood: MOODS[answers[0]],
      sleep: SLEEPS[answers[1]],
      cravings: CRAVINGS[answers[2]],
      drank: answers[3] === 1,
    };
    const today = localDateKey(now);
    const s = getState();
    const result = checkInOutcome(value, s.checkIns, today);
    actions.logCheckIn(value);
    if (good.trim()) actions.addGoodThingDaily(good);
    // Two "Hard" or "Strong" answers in a row: back to daily check-ins for 14 days.
    if (twoHardInARow([...s.checkIns, { ...value, date: today }])) actions.setCheckinDailyUntil(now + 14 * DAY);
    const d7 = s.program.completedAt[7];
    const pd = d7 !== undefined ? programDayNumber(d7, now) : 0;
    const screen = frequencyScreen({ programDay: pd, stage: s.checkinStage });
    if (screen && !(result === 'slip')) setFreq(screen);
    if (result === 'slip') {
      router.replace('/slip');
      return;
    }
    if (result === 'sos') return setOutcome(signs.length ? 'sosSigns' : result);
    // Sleep rules: a rested score of 3 or lower, or "Badly", counts as a bad night.
    const nights = nightsByDate([...s.checkIns, { date: today, sleep: value.sleep }], s.sleepLog);
    const rule = sleepRuleOutcome(nights, today, { now, doctorAt: s.sleepRules.doctorAt });
    if (rule === 'doctor') {
      exercise.patch((st) => ({ sleepRules: { ...st.sleepRules, doctorAt: now } }));
      router.replace('/doctor-card?top=sleep');
      return;
    }
    if (rule === 'tips') {
      exercise.patch((st) => ({ sleepRules: { ...st.sleepRules, tipsAt: now } }));
      return setOutcome('badNights');
    }
    setOutcome(result === 'badNights' ? 'default' : result);
  };

  if (bodyStep !== 'done') {
    const afterBody = () => (bodyOnly ? close() : setBodyStep('done'));
    return (
      <Screen
        topBar={<TopBar mode="close" onLeave={close} label={C.title} />}
        footer={
          bodyStep === 'ask' ? (
            <Button
              title={B.next}
              disabled={!signs.length && !noneTicked}
              onPress={() => {
                actions.saveBodyCheck(signs);
                const t = bodyTriage(signs);
                if (t === 'emergency') router.replace('/emergency');
                else if (t === 'several') setBodyStep('several');
                else if (t === 'one') setBodyStep('one');
                else afterBody();
              }}
            />
          ) : bodyStep === 'several' ? (
            <>
              <Button title={B.severalButtons.helpline} icon="phone" variant="secondary" onPress={callHelpline} />
              <Button title={B.severalButtons.doctor} variant="secondary" onPress={() => router.push('/clinics')} />
              <Button title={B.severalButtons.next} onPress={afterBody} />
            </>
          ) : (
            <Button title={B.next} onPress={afterBody} />
          )
        }
      >
        <Title>{B.title}</Title>
        {bodyStep === 'ask' ? (
          <>
            <Txt variant="bodyLarge">{B.question}</Txt>
            <View style={{ gap: spacing.sm }}>
              {B.options.map((o, i) => (
                <Choice
                  key={o}
                  multi
                  label={o}
                  selected={signs.includes(BODY_SIGNS[i])}
                  onPress={() => {
                    setNoneTicked(false);
                    setSigns((p) => (p.includes(BODY_SIGNS[i]) ? p.filter((x) => x !== BODY_SIGNS[i]) : [...p, BODY_SIGNS[i]]));
                  }}
                />
              ))}
              <Choice multi label={B.none} selected={noneTicked} onPress={() => { setSigns([]); setNoneTicked(!noneTicked); }} />
            </View>
          </>
        ) : (
          <Reply tone={bodyStep === 'several' ? 'sos' : 'tint'} text={bodyStep === 'several' ? B.replySeveral : B.replyOne} />
        )}
      </Screen>
    );
  }

  if (taskFirst) {
    return (
      <Screen stepLayout topBar={<TopBar mode="close" onLeave={close} label={C.title} />}>
        <TaskCheckBody day={8} onNext={() => setTaskFirst(false)} />
      </Screen>
    );
  }

  if (freq && freqStep) {
    const F = later.checkinFrequency[freq];
    const ids = freq === 'd31' ? (['three', 'daily'] as const) : (['weekly', 'three', 'daily'] as const);
    const drinkDays = getState().numbers?.drinkDays;
    const names = (days: number[]) => days.map((d) => new Intl.DateTimeFormat(undefined, { weekday: 'long' }).format(new Date(2026, 0, 4 + d)));
    const replyFor = (id: (typeof ids)[number]) => {
      if (id === 'daily') return null;
      if (id === 'three') {
        const [a1, a2, a3] = names(threeCheckInDays(drinkDays));
        return fill(later.checkinFrequency.d31.reply, { 'weekday 1': a1, 'weekday 2': a2, 'weekday 3': a3 });
      }
      return fill(later.checkinFrequency.d91.reply, { weekday: names([weeklyCheckInDay(drinkDays)])[0] });
    };
    return (
      <Screen topBar={<TopBar mode="close" onLeave={close} />} footer={freqReply !== null ? <Button title={C.button} onPress={close} /> : null}>
        <Title>{F.title}</Title>
        <Txt variant="bodyLarge">{F.body}</Txt>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {F.options.map((o, i) => (
            <Choice
              key={o}
              label={o}
              selected={false}
              onPress={() => {
                actions.setCheckinFrequency(ids[i], freq);
                setFreqReply(replyFor(ids[i]) ?? '');
              }}
            />
          ))}
        </View>
        {freqReply ? <Reply tone="win" text={freqReply} /> : null}
      </Screen>
    );
  }

  if (outcome) {
    return (
      <Screen topBar={<TopBar mode="close" onLeave={close} />}>
        <Title>{C.title}</Title>
        {outcome === 'sosSigns' ? (
          <>
            <Reply tone="sos" text={B.replyHardWithSigns} />
            <Button title={B.hardButtons.helpline} icon="phone" onPress={callHelpline} />
            <Button title={B.hardButtons.script} variant="secondary" icon="play" onPress={() => router.replace('/sos')} />
          </>
        ) : outcome === 'sos' ? (
          <>
            <Reply text={C.replies.hard} />
            <Button title={after.tools.rows.sos.action} icon="play" onPress={() => router.replace('/sos')} />
          </>
        ) : outcome === 'badNights' ? (
          <>
            <Reply text={stripSources(days.day6.sleep.badNights)} />
            {daysFree <= 7 ? <Reply tone="sos" text={days.day6.sleep.badNightsFirstWeek} /> : null}
            <Button title={days.day6.sleep.badNightsButtons.reset} icon="bed" onPress={() => router.replace('/ongoing/sleep-reset')} />
            <Button title={days.day6.sleep.badNightsButtons.notNow} variant="secondary" onPress={close} />
          </>
        ) : (
          <>
            <Reply
              tone="win"
              text={
                outcome === 'fewCravings'
                  ? C.replies.aFew
                  : goodThing.trim()
                    ? fill(later.checkinQ5.replies[rotate % later.checkinQ5.replies.length], { 'day X': daysFree, 'good thing': goodThing.trim() })
                    : fill(C.replies.rotate[rotate], { 'day X': daysFree })
              }
            />
            <Button title={C.button} onPress={() => (freq ? setFreqStep(true) : close())} />
          </>
        )}
      </Screen>
    );
  }

  const question = C.questions[q] ?? C.questions[3];
  if (q === 4) {
    return (
      <Screen
        key="q5"
        topBar={<TopBar mode="back" onLeave={() => setQ(3)} label={C.title} right={<Txt variant="label" tone="primary">{`5 / 5`}</Txt>} />}
        footer={
          <>
            <Button title={C.button} disabled={!goodThing.trim()} onPress={() => submit(a, goodThing)} />
            <Pressable onPress={() => submit(a, '')} accessibilityRole="link" style={{ minHeight: 48, justifyContent: 'center', alignItems: 'center' }}>
              <Txt variant="label" tone="primary">{later.checkinQ5.skip}</Txt>
            </Pressable>
          </>
        }
      >
        <Title accessibilityLiveRegion="polite">{later.checkinQ5.text}</Title>
        <Field autoFocus label={later.checkinQ5.text} placeholder={later.checkinQ5.placeholder} value={goodThing} onChangeText={setGoodThing} maxLength={140} />
      </Screen>
    );
  }
  return (
    <Screen
      key={q}
      topBar={
        <TopBar
          mode={q === 0 ? 'close' : 'back'}
          onLeave={q === 0 ? close : () => setQ(q === 2 && skipSleep ? 0 : q - 1)}
          label={C.title}
          right={<Txt variant="label" tone="primary">{`${q + 1} / 5`}</Txt>}
        />
      }
      footer={
        unwellLink ? (
          <Pressable onPress={() => router.push('/unwell')} accessibilityRole="link" style={{ minHeight: 48, padding: spacing.sm, backgroundColor: c.sosSoft, borderRadius: radius.md, justifyContent: 'center' }}>
            <Txt variant="label" style={{ color: c.onSosSoft, textAlign: 'center' }}>
              {C.unwellLink}
            </Txt>
          </Pressable>
        ) : null
      }
    >
      <View
        accessibilityRole="progressbar"
        accessibilityLabel={C.title}
        accessibilityValue={{ min: 0, max: 5, now: q + 1 }}
        style={{ flexDirection: 'row', gap: spacing.xs }}
      >
        {[0, 1, 2, 3, 4].map((index) => (
          <View
            key={index}
            style={{ flex: 1, height: 5, borderRadius: radius.full, backgroundColor: index <= q ? c.primary : c.surfaceSunk }}
          />
        ))}
      </View>
      <View style={{ width: 56, height: 56, marginTop: spacing.sm, borderRadius: radius.full, backgroundColor: c.primaryTint, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={QUESTION_ICONS[q]} color={c.onPrimaryTint} size={28} />
      </View>
      <Title accessibilityLiveRegion="polite">{later31 && 'textLater' in question ? question.textLater : question.text}</Title>
      {q === 0 ? (
        <Txt variant="callout" tone="soft">
          {later31 && lastWeekday ? fill(C.introLater, { 'weekday of last check-in': lastWeekday }) : C.intro}
        </Txt>
      ) : null}
      <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
        {question.options.map((o, i) => (
          <Choice
            key={o}
            label={o}
            selected={a[q] === i}
            onPress={() => {
              const next = [...a.slice(0, q), i];
              let nq = q + 1;
              if (nq === 1 && skipSleep) {
                next.push(SLEEPS.indexOf(sleepFromRested(loggedRested!)));
                nq = 2;
              }
              setA(next);
              // "Yes" opens the slip flow at once; otherwise Question 5 (one good thing) follows.
              if (nq < C.questions.length) setQ(nq);
              else if (next[3] === 1) submit(next);
              else setQ(4);
            }}
          />
        ))}
      </View>
    </Screen>
  );
}
