/**
 * Ongoing exercises 1 to 3 (weeks 2 to 12): urge surfing, sleep reset (set-up,
 * morning log, two-week result) and thought check. Copy: content/exercises_v2.md.
 */
import { router } from 'expo-router';
import { useState } from 'react';
import { Switch, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Chips, Field, Reply, Slider } from '@/components/controls';
import { Checklist, VoiceGuide } from '@/components/exercise-controls';
import { PickerField } from '@/components/picker-field';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { exercises } from '@/content';
import { useNow } from '@/hooks/use-now';
import { haptics } from '@/lib/haptics';
import { fill } from '@/logic/copy';
import { sleepNight, sleepResult, urgeSurfReply } from '@/logic/exercises';
import { localDateKey } from '@/logic/time';
import { BreathingTool } from '@/screens/lesson/day-steps';
import { getState, useApp } from '@/store';
import { exercise } from '@/store/actions';
import { derive } from '@/store/derived';
import { spacing, useColors } from '@/theme';

export interface OngoingProps {
  onDone: () => void;
  /** Id of the saved item this screen follows up (event, good thing, problem). */
  itemId?: string;
}

const SAVE = exercises.diary.d4.save;
const DONE = exercises.supportCircle.message.buttons.done;
const NEXT = exercises.readiness.importance.button;
const hm = (d: Date) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
const clockDate = (hhmm: string | undefined, fallback: number) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm ?? '');
  return new Date(2000, 0, 1, m ? Number(m[1]) : fallback, m ? Number(m[2]) : 0);
};

type SurfPhase = 'start' | 'rate' | 'guide' | 'again' | 'reply' | 'breathe';

/** O1 Urge surfing. */
export function UrgeSurf({ onDone }: OngoingProps) {
  const U = exercises.urgeSurf;
  const [phase, setPhase] = useState<SurfPhase>('start');
  const [mode, setMode] = useState<'real' | 'memory'>('real');
  const [before, setBefore] = useState<number | null>(null);
  const [after, setAfter] = useState<number | null>(null);
  const [second, setSecond] = useState(false);
  const lastWait = useApp((s) => s.urgeWait[s.urgeWait.length - 1]);

  if (phase === 'start') {
    return (
      <StepLayout
        footer={
          <>
            <Button title={U.start.real} onPress={() => { setMode('real'); setPhase('rate'); }} />
            <Button title={U.start.memory} variant="secondary" onPress={() => { setMode('memory'); setPhase('rate'); }} />
          </>
        }
      >
        <Title>{U.start.title}</Title>
        <Txt variant="bodyLarge">{U.start.body}</Txt>
        {lastWait ? (
          <Card tone="tint">
            <Txt variant="callout">{fill(exercises.triggerMap.urgeLine, { before: lastWait.before, after: lastWait.after })}</Txt>
          </Card>
        ) : null}
      </StepLayout>
    );
  }
  if (phase === 'rate') {
    return (
      <StepLayout footer={<Button title={U.rate.button} icon="play" disabled={before === null} onPress={() => setPhase('guide')} />}>
        <Title>{U.rate.title}</Title>
        <Slider label={U.rate.title} ends={U.rate.ends} value={before} onChange={setBefore} />
      </StepLayout>
    );
  }
  if (phase === 'guide') {
    return (
      <StepLayout>
        <VoiceGuide lines={U.voice} onScreen={U.onScreen} onDone={() => setPhase('again')} />
      </StepLayout>
    );
  }
  if (phase === 'breathe') {
    return (
      <StepLayout>
        <BreathingTool onDone={() => { setAfter(null); setSecond(true); setPhase('again'); }} />
      </StepLayout>
    );
  }
  const reply = after === null || before === null ? null : urgeSurfReply(before, after, second);
  if (phase === 'reply' && reply) {
    return (
      <StepLayout
        footer={
          reply === 'same' && !second ? (
            <Button title={NEXT} onPress={() => setPhase('breathe')} />
          ) : (
            <Button title={DONE} onPress={onDone} />
          )
        }
      >
        <Title>{U.again.title}</Title>
        <Reply tone={reply === 'lower' ? 'win' : 'tint'} text={reply === 'lower' ? fill(U.replyLower, { before: before!, after: after! }) : U.replySame} />
      </StepLayout>
    );
  }
  return (
    <StepLayout
      footer={
        <Button
          title={SAVE}
          disabled={after === null}
          onPress={() => {
            if (!second) exercise.logUrgeSurf(before!, after!, mode);
            haptics.success();
            // 8 or more on the second try opens "Talk to someone now" from the SOS screen.
            if (urgeSurfReply(before!, after!, second) === 'talk') router.replace('/sos?stage=talk');
            else setPhase('reply');
          }}
        />
      }
    >
      <Title>{U.again.title}</Title>
      <Slider label={U.again.title} ends={U.again.ends} value={after} onChange={setAfter} />
    </StepLayout>
  );
}

/** O2.1 Sleep reset set-up. */
export function SleepReset({ onDone }: OngoingProps) {
  const S = exercises.sleepReset.setup;
  const c = useColors();
  const s = getState();
  const [wake, setWake] = useState(() => clockDate(s.sleepReset?.wakeTime ?? s.numbers?.wakeTime, 7));
  const [wind, setWind] = useState<string[]>(s.sleepReset?.windDown ?? []);
  const [logOn, setLogOn] = useState(s.sleepReset?.logOn ?? true);
  return (
    <StepLayout
      footer={
        <Button
          title={S.button}
          onPress={() => {
            exercise.patch({ sleepReset: { wakeTime: hm(wake), windDown: wind, logOn, startedAt: localDateKey(Date.now()) } });
            haptics.success();
            onDone();
          }}
        />
      }
    >
      <Title>{S.title}</Title>
      <Txt variant="bodyLarge">{S.body}</Txt>
      <Card tone="tint">
        <Txt variant="bodyStrong" style={{ color: c.onPrimaryTint }}>
          {S.rule1}
        </Txt>
      </Card>
      <PickerField label={S.timeLabel} mode="time" value={wake} display={hm(wake)} onChange={setWake} />
      <Card tone="tint">
        <Txt variant="bodyStrong" style={{ color: c.onPrimaryTint }}>
          {S.rule2}
        </Txt>
      </Card>
      <Txt variant="label">{S.checklistLabel}</Txt>
      <Checklist items={S.checklist} checked={wind} onToggle={(o) => setWind((l) => (l.includes(o) ? l.filter((x) => x !== o) : [...l, o]))} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 60 }}>
        <Txt variant="body" style={{ flex: 1 }}>
          {S.switchLabel}
        </Txt>
        <Switch
          value={logOn}
          onValueChange={(v) => { haptics.select(); setLogOn(v); }}
          accessibilityLabel={S.switchLabel}
          trackColor={{ true: c.primary, false: c.surfaceSunk }}
          thumbColor={process.env.EXPO_OS === 'android' ? (logOn ? c.onPrimary : c.surface) : undefined}
          ios_backgroundColor={c.surfaceSunk}
        />
      </View>
    </StepLayout>
  );
}

/** O2.2 Morning sleep log (and O2.3 after night 14). */
export function SleepLog({ onDone }: OngoingProps) {
  const L = exercises.sleepReset.log;
  const s = getState();
  const [today] = useState(() => localDateKey(Date.now()));
  const night = sleepNight(s.sleepReset?.startedAt ?? today, today);
  const [asleep, setAsleep] = useState(() => clockDate(s.numbers?.bedTime, 23));
  const [wakeUps, setWakeUps] = useState<number | null>(null);
  const [rested, setRested] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  if (saved && night >= 14) return <SleepResult onDone={onDone} />;
  return (
    <StepLayout
      footer={
        saved ? (
          <Button title={DONE} onPress={onDone} />
        ) : (
          <Button
            title={L.button}
            disabled={wakeUps === null || rested === null}
            onPress={() => {
              exercise.logSleep({ night, asleepAt: hm(asleep), wakeUps: wakeUps!, rested: rested! });
              haptics.success();
              setSaved(true);
            }}
          />
        )
      }
    >
      <Title>{L.title}</Title>
      <PickerField label={L.asleepLabel} mode="time" value={asleep} display={hm(asleep)} onChange={setAsleep} icon="moon" />
      <Txt variant="label">{L.wakeUpsLabel}</Txt>
      <Chips options={L.wakeUps} selected={wakeUps === null ? [] : [L.wakeUps[wakeUps]]} onToggle={(o) => setWakeUps(L.wakeUps.indexOf(o as (typeof L.wakeUps)[number]))} />
      <Slider label={L.restedLabel} ends={L.ends} value={rested} onChange={setRested} />
      {saved ? <Reply tone="win" text={fill(L.reply, { 'night number': night })} /> : null}
    </StepLayout>
  );
}

/** O2.3 Your two weeks of sleep: one bar per night. */
export function SleepResult({ onDone }: OngoingProps) {
  const R = exercises.sleepReset.result;
  const c = useColors();
  const log = useApp((s) => s.sleepLog);
  const result = sleepResult(log);
  const sorted = [...log].sort((a, b) => a.night - b.night).slice(-14);
  return (
    <StepLayout
      footer={
        <>
          {result && !result.up ? <Button title={R.doctor} variant="secondary" onPress={() => router.push('/doctor-card?top=sleep')} /> : null}
          <Button title={R.keepGoing} onPress={onDone} />
        </>
      }
    >
      <Title>{R.title}</Title>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 4, height: 140 }} accessible accessibilityLabel={sorted.map((n) => `${n.night}: ${n.rested}`).join(', ')}>
        {sorted.map((n) => (
          <View key={n.night} style={{ flex: 1, height: `${Math.max(4, n.rested * 10)}%`, borderRadius: 4, backgroundColor: n.rested <= 3 ? c.sos : c.primary }} />
        ))}
      </View>
      {result ? (
        <>
          <Txt variant="bodyLarge">{fill(R.body, { 'first 3 nights average': result.first, 'last 3 nights average': result.last })}</Txt>
          <Reply tone={result.up ? 'win' : 'tint'} text={result.up ? R.replyUp : R.replyNotUp} />
        </>
      ) : null}
    </StepLayout>
  );
}

type ThoughtPhase = 'catch' | 'check' | 'truer' | 'saved';

/** O3 Thought check. */
export function ThoughtCheck({ onDone, itemId }: OngoingProps) {
  const T = exercises.thoughtCheck;
  const now = useNow(60_000);
  const s = useApp((x) => x);
  const d = derive(s, now);
  const belief = s.beliefTest ? exercises.beliefTest.pick.options[['relax', 'sleep', 'fun', 'stress', 'lonely'].indexOf(s.beliefTest.belief)] : undefined;
  const chips = [...T.catch.chips, ...(belief ? [belief] : []), T.catch.other];
  const [phase, setPhase] = useState<ThoughtPhase>('catch');
  // "?item=first" (Day 30 Sam story, M4, Thought check re-offer) pre-selects the first chip.
  const [thought, setThought] = useState<string | null>(itemId === 'first' ? T.catch.chips[0] : belief ?? null);
  const [other, setOther] = useState('');
  const [beforeV, setBeforeV] = useState<number | null>(null);
  const [answers, setAnswers] = useState(['', '', '']);
  const [truer, setTruer] = useState('');
  const [afterV, setAfterV] = useState<number | null>(null);
  const text = thought === T.catch.other ? other.trim() : thought ?? '';

  if (phase === 'catch') {
    return (
      <StepLayout footer={<Button title={T.catch.button} disabled={!text || beforeV === null} onPress={() => setPhase('check')} />}>
        <Title>{T.catch.title}</Title>
        <Txt variant="bodyLarge">{T.catch.body}</Txt>
        <Chips options={chips} selected={thought ? [thought] : []} onToggle={(o) => setThought(thought === o ? null : o)} />
        {thought === T.catch.other ? <Field placeholder={T.catch.otherPlaceholder} value={other} onChangeText={setOther} maxLength={120} /> : null}
        <Slider label={T.catch.sliderLabel} ends={T.catch.ends} value={beforeV} onChange={setBeforeV} />
      </StepLayout>
    );
  }
  if (phase === 'check') {
    const C = T.check;
    const set = (i: number, v: string) => setAnswers((a) => a.map((x, k) => (k === i ? v : x)));
    return (
      <StepLayout footer={<Button title={C.button} onPress={() => setPhase('truer')} />}>
        <Title>{C.title}</Title>
        <Card tone="tint">
          <Txt variant="heading">{text}</Txt>
        </Card>
        <Field label={C.f1} value={answers[0]} onChangeText={(v) => set(0, v)} multiline maxLength={280} />
        <Field label={C.f2} value={answers[1]} onChangeText={(v) => set(1, v)} multiline maxLength={280} />
        <Field label={C.f3} helper={d.afterMode ? fill(C.helper3, { 'day X': d.daysFree, 'money saved': d.savedText }) : undefined} value={answers[2]} onChangeText={(v) => set(2, v)} multiline maxLength={280} />
      </StepLayout>
    );
  }
  const R = T.truer;
  return (
    <StepLayout
      footer={
        phase === 'saved' ? (
          <Button title={DONE} onPress={onDone} />
        ) : (
          <Button
            title={R.button}
            disabled={!truer.trim() || afterV === null}
            onPress={() => {
              exercise.addThought({ thought: text, beliefBefore: beforeV!, lastTime: answers[0].trim(), friend: answers[1].trim(), evidence: answers[2].trim(), truer: truer.trim(), beliefAfter: afterV! });
              haptics.success();
              setPhase('saved');
            }}
          />
        )
      }
    >
      <Title>{R.title}</Title>
      <Txt variant="bodyLarge">{R.body}</Txt>
      <Chips options={R.examples} selected={R.examples.includes(truer as (typeof R.examples)[number]) ? [truer] : []} onToggle={(o) => setTruer(o)} />
      <Field label={R.fieldLabel} value={truer} onChangeText={setTruer} multiline maxLength={200} />
      <Slider label={R.sliderLabel} ends={T.catch.ends} value={afterV} onChange={setAfterV} />
      {phase === 'saved' ? <Reply tone="win" text={fill(R.reply, { before: beforeV ?? 0, after: afterV ?? 0 })} /> : null}
    </StepLayout>
  );
}
