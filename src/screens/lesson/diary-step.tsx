import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';

import { Button } from '@/components/button';
import { Paragraphs } from '@/components/copy-text';
import { Chips, Reply, Segmented, Slider, Stepper } from '@/components/controls';
import { PickerField } from '@/components/picker-field';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { day0, exercises } from '@/content';
import { haptics } from '@/lib/haptics';
import { fill } from '@/logic/copy';
import { d6Paragraph, diaryNext, type BabyFlag, type DiaryNext } from '@/logic/safety';
import { getState, useApp } from '@/store';
import { actions, exercise } from '@/store/actions';
import { safetyInputOf } from '@/store/derived';
import { usePregnancy } from '../exercises/common';
import { DrinkPicture } from './day0-steps';
import { DAY, localDateKey } from '@/logic/time';
import { mostCommon } from '@/logic/exercises';
import { spacing, useColors } from '@/theme';

import type { StepProps } from './types';

const D = exercises.diary;
/** Chip index to stored id for "Anything else this morning?". */
const FLAG_IDS = ['slept_badly', 'anxious', 'headache', 'shakes', 'morning_drink', 'none'] as const;
const timeLabel = (d: Date) => new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(d);
const hm = (d: Date) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

type Phase = 'moodTomorrow' | 'd1' | 'd2' | 'd3' | 'd4' | 'result';

/** Day 2's next-morning test: the morning number is copied only if the user drank (else null). */
function saveActualMorning(day: number, drank: boolean, morning?: number) {
  if (day !== 3) return;
  exercise.patch((s) => (s.beliefTest ? { beliefTest: { ...s.beliefTest, actualMorning: drank ? morning ?? null : null } } : {}));
}

/**
 * D.1 to D.4: the one-minute drink diary at the start of Days 1 to 7, then the safety
 * rules D.5 (shakes, morning drink, 10 or more), D.6 (drinking more before Day 7) and
 * D.7 (low mood twice in a row). Rules and routing live in logic/safety.ts.
 */
export function Diary({ day, onNext, standalone }: StepProps & { standalone?: boolean }) {
  const { pregnancy, doctorRoute, noDrink } = usePregnancy();
  const d6Para = useApp((s) => {
    const input = safetyInputOf(s);
    return input ? d6Paragraph(input) : 'keepNormal';
  });
  // Baby flags and `already_stopped`: "Mood tomorrow morning" sits at the top of the Day 3 diary instead of the next-morning test.
  const askMood = day === 3 && noDrink && getState().beliefTest !== undefined && getState().beliefTest?.moodTomorrow === undefined;
  const [phase, setPhase] = useState<Phase>(askMood ? 'moodTomorrow' : 'd1');
  const [moodTomorrow, setMoodTomorrow] = useState<number | null>(null);
  // Logged today already (from the Home card): the lesson moves straight on.
  const [loggedToday] = useState(() => getState().diary.some((e) => localDateKey(e.loggedAt) === localDateKey(Date.now())));
  useEffect(() => {
    if (!standalone && loggedToday) onNext();
    // Only on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [drank, setDrank] = useState<boolean | null>(null);
  const [types, setTypes] = useState<string[]>([]);
  const [count, setCount] = useState(2);
  const [more, setMore] = useState(false);
  const [time, setTime] = useState(() => new Date(2000, 0, 1, 19, 0));
  const prior = getState().diary;
  const [where, setWhere] = useState<string[]>(() => (day >= 4 ? mostCommon(prior.flatMap((e) => (e.where ? [e.where] : []))) : []));
  const [who, setWho] = useState<string[]>(() => (day >= 4 ? mostCommon(prior.flatMap((e) => e.withWhom ?? [])) : []));
  const [before, setBefore] = useState<number | null>(null);
  const [morning, setMorning] = useState<number | null>(null);
  const [flags, setFlags] = useState<string[]>([]);
  const [next, setNext] = useState<DiaryNext>('saved');
  const [later, setLater] = useState(false);
  const one = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [v]);
  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const toggleFlag = (label: string) => {
    if (label === D.d4.chips[5]) return setFlags(flags.includes(label) ? [] : [label]);
    setFlags(toggle(flags.filter((f) => f !== D.d4.chips[5]), label));
  };

  const d1 = (
    <StepLayout
      footer={
        drank === null ? (
          <Button title={D.d1.next} disabled />
        ) : drank ? (
          <Button title={D.d1.next} onPress={() => setPhase('d2')} />
        ) : (
          <Button
            title={D.d1.next}
            onPress={() => {
              actions.logDiary({ drank: false });
              saveActualMorning(day, false);
              onNext();
            }}
          />
        )
      }
    >
      <Title>{D.d1.title}</Title>
      <Txt variant="callout" tone="soft">
        {D.d1.body}
      </Txt>
      <Txt variant="heading">{D.d1.question}</Txt>
      <Segmented
        options={[
          { id: 'yes', label: D.d1.yes },
          { id: 'no', label: D.d1.no },
        ]}
        value={drank === null ? null : drank ? 'yes' : 'no'}
        onChange={(v) => setDrank(v === 'yes')}
      />
      {drank === false ? (
        <>
          <Reply text={pregnancy === 'pregnant_stop_now' ? D.d1.replyNoPregnantStopNow : pregnancy === 'pregnant_dependent' ? D.d1.replyNoPregnantDependent : D.d1.replyNo} />
          {doctorRoute ? <Reply tone="sos" text={D.d1.extraLine04b} /> : null}
        </>
      ) : null}
    </StepLayout>
  );

  if (phase === 'moodTomorrow') {
    const M = exercises.beliefTest.moodTomorrow;
    return (
      <StepLayout
        footer={
          <Button
            title={D.d1.next}
            disabled={moodTomorrow === null}
            onPress={() => {
              exercise.patch((s) => ({ beliefTest: { belief: s.beliefTest?.belief ?? 'relax', ...s.beliefTest, moodTomorrow: moodTomorrow! } }));
              setPhase('d1');
            }}
          />
        }
      >
        <Title>{M.title}</Title>
        <Slider label={M.title} ends={M.ends} value={moodTomorrow} onChange={setMoodTomorrow} />
      </StepLayout>
    );
  }

  if (phase === 'd1') return d1;

  if (phase === 'd2') {
    return (
      <StepLayout footer={<Button title={D.d2.next} disabled={!types.length} onPress={() => setPhase('d3')} />}>
        <Title>{D.d2.title}</Title>
        <Chips options={D.d2.chips} selected={types} onToggle={(o) => setTypes(toggle(types, o))} />
        <Stepper label={D.d2.stepperLabel} value={count} min={0.5} max={30} step={0.5} onChange={(v) => { setMore(false); setCount(v); }} />
        <Chips options={[D.d2.more]} selected={more ? [D.d2.more] : []} onToggle={() => setMore(!more)} />
        <DrinkPicture helper={D.d2.helper} />
      </StepLayout>
    );
  }

  if (phase === 'd3') {
    return (
      <StepLayout footer={<Button title={D.d3.next} disabled={!where.length || !who.length} onPress={() => setPhase('d4')} />}>
        <Title>{D.d3.title}</Title>
        <PickerField label={D.d3.timeLabel} mode="time" value={time} display={timeLabel(time)} onChange={setTime} icon="glass" />
        <Txt variant="label">{D.d3.whereLabel}</Txt>
        <Chips options={D.d3.where} selected={where} onToggle={(o) => setWhere(one(where, o))} />
        <Txt variant="label">{D.d3.withLabel}</Txt>
        <Chips options={D.d3.with} selected={who} onToggle={(o) => setWho(toggle(who, o))} />
      </StepLayout>
    );
  }

  const save = () => {
    const ids = flags.map((f) => FLAG_IDS[D.d4.chips.indexOf(f as (typeof D.d4.chips)[number])]);
    const total = more ? 31 : count;
    actions.logDiary({ drank: true, drinkTypes: types, count: total, firstDrinkAt: hm(time), where: where[0], withWhom: who, moodBefore: before ?? undefined, moodMorning: morning ?? undefined, morningFlags: ids });
    saveActualMorning(day, true, morning ?? undefined);
    const s = getState();
    const now = Date.now();
    const day0At = s.program.completedAt[0] ?? now;
    const result = diaryNext({
      entries: s.diary.filter((e) => e.drank),
      day,
      a1: s.audit?.answers[0],
      d5bLastShownAt: s.diaryFlags?.d5bLastShownAt,
      // 0.4b-plan option 3 (cut down first) hides D.6.
      d6Hidden: s.doctorPlan.outcome === 'taper',
      drinksPerWeek: s.numbers?.drinksPerWeek ?? 0,
      daysSinceDay0: Math.max(1, (now - day0At) / DAY),
      d5Shown: s.diaryFlags?.d5Shown,
      d6Shown: s.diaryFlags?.d6Shown,
      d7LastShownAt: s.diaryFlags?.d7LastShownAt,
      now,
      moodBefore: before ?? undefined,
    });
    if (result === 'D5') actions.escalateDiary();
    if (result === 'D5b') actions.markDiaryRule('d5b');
    if (result === 'D6') actions.markDiaryRule('d6Shown');
    if (result === 'D7') actions.markDiaryRule('d7');
    haptics.success();
    setNext(result);
    setPhase('result');
  };

  if (phase === 'd4') {
    return (
      <StepLayout footer={<Button title={D.d4.save} disabled={before === null || morning === null || !flags.length} onPress={save} />}>
        <Title>{D.d4.title}</Title>
        <Slider label={D.d4.slider1} ends={D.d4.ends} value={before} onChange={setBefore} />
        <Slider label={D.d4.slider2} ends={D.d4.ends} value={morning} onChange={setMorning} />
        <Txt variant="label">{D.d4.chipsLabel}</Txt>
        <Chips options={D.d4.chips} selected={flags} onToggle={toggleFlag} />
      </StepLayout>
    );
  }

  return <DiaryResult next={next} before={before} morning={morning} pregnancy={pregnancy} d6Para={d6Para} later={later} setLater={setLater} onNext={onNext} />;
}

function DiaryResult({ next, before, morning, pregnancy, d6Para, later, setLater, onNext }: { next: DiaryNext; before: number | null; morning: number | null; pregnancy: BabyFlag; d6Para: 'slow' | 'keepNormal' | 'baby'; later: boolean; setLater: (v: boolean) => void; onNext: () => void }) {
  const c = useColors();
  const baby = pregnancy !== 'none';
  const [mood, setMood] = useState<'yes' | 'no' | 'rather' | null>(null);

  if (next === 'D5') {
    const d = D.d5;
    return (
      <StepLayout
        footer={
          <>
            <Button title={d.buttons.summary} variant="secondary" onPress={() => router.push('/doctor-summary')} />
            <Button title={d.buttons.clinic} variant="secondary" onPress={() => router.push('/clinics?from=doctor')} />
            <Button title={d.buttons.talked} variant="secondary" onPress={() => router.push('/doctor')} />
            {later ? <Button title={D.d1.next} onPress={onNext} /> : <Button title={baby ? d.buttons.laterBaby : d.buttons.later} onPress={() => setLater(true)} />}
          </>
        }
      >
        <Title>{d.title}</Title>
        <Paragraphs lines={baby ? [d.body[0], d.bodyBaby] : d.body} />
        <Pressable accessibilityRole="link" onPress={() => router.push('/doctor-help')} hitSlop={8} style={{ minHeight: 44, justifyContent: 'center' }}>
          <Txt variant="callout" tone="primary" style={{ textDecorationLine: 'underline' }}>
            {d.link}
          </Txt>
        </Pressable>
        {later ? <Reply text={baby ? d.replyLaterBaby : d.replyLater} /> : null}
      </StepLayout>
    );
  }

  if (next === 'D5b') {
    const d = D.d5b;
    return (
      <StepLayout footer={<Button title={d.button} onPress={onNext} />}>
        <Title>{d.title}</Title>
        <Paragraphs lines={d.body} />
      </StepLayout>
    );
  }

  if (next === 'D6') {
    const d = D.d6;
    // Third paragraph: "go back slowly" (withdrawal), "keep to your normal amount" (safe, check), or the baby line.
    const third =
      d6Para === 'baby'
        ? pregnancy === 'pregnant_stop_now' ? d.pregnantStopNow : pregnancy === 'pregnant_dependent' ? d.pregnantDependent : day0.babyFlags.replacement[pregnancy as Exclude<BabyFlag, 'none'>]
        : d6Para === 'slow' ? d.body[2] : d.keepNormal;
    const lines = [d.body[0], d.body[1], third, d.body[3]];
    return (
      <StepLayout
        footer={
          <>
            <Button title={d.buttons.clinic} variant="secondary" onPress={() => router.push('/clinics')} />
            <Button title={d.buttons.gotIt} onPress={onNext} />
          </>
        }
      >
        <Title>{d.title}</Title>
        <Paragraphs lines={lines} />
      </StepLayout>
    );
  }

  if (next === 'D7') {
    const d = D.d7;
    return (
      <StepLayout footer={<Button title={d.next} disabled={mood === null || mood === 'yes'} onPress={onNext} />}>
        <Title>{d.title}</Title>
        <Txt variant="bodyLarge">{d.body}</Txt>
        <Txt variant="heading">{d.question}</Txt>
        <Segmented
          options={[
            { id: 'yes' as const, label: d.options.yes },
            { id: 'no' as const, label: d.options.no },
            { id: 'rather' as const, label: d.options.rather },
          ]}
          value={mood}
          onChange={(v) => {
            setMood(v);
            if (v === 'yes') router.push('/crisis');
          }}
        />
        {mood === 'no' ? <Reply text={d.replyNo} /> : null}
        {mood === 'rather' ? (
          <>
            <Reply text={d.replyRather} />
            <Button title={d.buttonHelp} variant="secondary" onPress={() => router.push('/crisis')} />
          </>
        ) : null}
        {mood === 'yes' ? <Button title={d.next} onPress={onNext} /> : null}
      </StepLayout>
    );
  }

  const gap = before !== null && morning !== null && morning < before;
  return (
    <StepLayout footer={<Button title={D.d1.next} onPress={onNext} />}>
      <View style={{ height: spacing.sm }} />
      <Reply tone={gap ? 'tint' : 'win'} text={gap ? fill(D.d4.replyGap, { 'slider 1': String(before), 'slider 2': String(morning) }) : D.d4.replyDefault} />
      <View style={{ height: 1, backgroundColor: c.border }} />
    </StepLayout>
  );
}
