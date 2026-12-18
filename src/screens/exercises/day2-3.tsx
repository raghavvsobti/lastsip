/**
 * Day 2 "My next-morning test" (2.2b to 2.2e) and Day 3 "My body check and my
 * people" (3.3b to 3.3e). Copy: content/exercises_v2.md via src/content/exercises.ts.
 */
import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Chips, Choice, Field, Reply, Segmented, Slider } from '@/components/controls';
import { ScalePicture } from '@/components/scale-picture';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { exercises } from '@/content';
import { haptics } from '@/lib/haptics';
import { fill } from '@/logic/copy';
import { beliefFromOption, day7DateAt, topGain } from '@/logic/exercises';
import { getState, setState } from '@/store';
import { exercise } from '@/store/actions';
import { spacing } from '@/theme';

import type { StepProps } from '../lesson/types';
import { exerciseVars, finish, SkipButton, usePregnancy } from './common';

const B = exercises.beliefTest;
const NEXT = exercises.readiness.importance.button;
const toggle = (l: string[], v: string) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);

/** Chips where one option ("None right now", "Nobody comes to mind") clears the others. */
function exclusiveToggle(list: string[], v: string, none: string) {
  if (v === none) return list.includes(none) ? [] : [none];
  return toggle(list.filter((x) => x !== none), v);
}

type BeliefPhase = 'pick' | 'predict' | 'gains' | 'weights' | 'why' | 'gainsSaved' | 'worries' | 'worriesSaved';

/** 2.2b Which one still feels true? 2.2c Make a prediction. 2.2d What stopping gives you. 2.2e Worries. */
export function BeliefTest({ step, onNext }: StepProps) {
  const { pregnancy } = usePregnancy();
  const [phase, setPhase] = useState<BeliefPhase>('pick');
  const [pick, setPick] = useState<number | null>(null);
  const [p1, setP1] = useState<number | null>(null);
  const [p2, setP2] = useState<number | null>(null);
  const [gains, setGains] = useState<string[]>([]);
  const [gainOther, setGainOther] = useState('');
  const [why, setWhy] = useState('');
  const [weights, setWeights] = useState<Record<string, 1 | 2 | 3>>({});
  const [worries, setWorries] = useState<string[]>([]);
  const [worryOther, setWorryOther] = useState('');
  const skip = <SkipButton stepId={step.id} onNext={onNext} />;
  const s = getState();
  const vars = exerciseVars({ ...s, beliefTest: { belief: beliefFromOption(pick ?? 0) } });

  if (phase === 'pick') {
    return (
      <StepLayout
        footer={
          <>
            <Button
              title={B.pick.button}
              disabled={pick === null}
              onPress={() => {
                exercise.patch((st) => ({ beliefTest: { ...st.beliefTest, belief: beliefFromOption(pick!) } }));
                // Pregnancy flags skip the prediction (they log "Mood tomorrow morning" instead).
                setPhase(pregnancy !== 'none' ? 'gains' : 'predict');
              }}
            />
            {skip}
          </>
        }
      >
        <Title>{B.pick.title}</Title>
        <Txt variant="bodyLarge">{B.pick.body}</Txt>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {B.pick.options.map((o, i) => (
            <Choice key={o} label={o} selected={pick === i} onPress={() => setPick(i)} />
          ))}
        </View>
        {pick === 5 ? <Reply text={B.pick.replyNone} /> : null}
      </StepLayout>
    );
  }

  if (phase === 'predict') {
    const P = B.predict;
    return (
      <StepLayout
        footer={
          <>
            <Button
              title={P.button}
              disabled={p1 === null || p2 === null}
              onPress={() => {
                exercise.patch((st) => ({ beliefTest: { belief: st.beliefTest?.belief ?? 'relax', ...st.beliefTest, predict1h: p1!, predictMorning: p2! } }));
                haptics.success();
                setPhase('gains');
              }}
            />
            {skip}
          </>
        }
      >
        <Title>{P.title}</Title>
        <Txt variant="bodyLarge">{fill(P.body, vars)}</Txt>
        <Slider label={fill(P.slider1, vars)} ends={P.ends} value={p1} onChange={setP1} />
        <Slider label={fill(P.slider2, vars)} ends={P.ends} value={p2} onChange={setP2} />
      </StepLayout>
    );
  }

  if (phase === 'gains' || phase === 'weights' || phase === 'why' || phase === 'gainsSaved') {
    const G = B.gains;
    const otherOn = gains.includes(G.chips[9]);
    const chips = gains.filter((g) => g !== G.chips[9]).concat(otherOn && gainOther.trim() ? [gainOther.trim()] : []);
    const WEIGHT_IDS = [1, 2, 3] as const;
    const weighed = chips.every((chip) => weights[chip] !== undefined);
    const save = () => {
      const picked = Object.fromEntries(chips.filter((chip) => weights[chip] !== undefined).map((chip) => [chip, weights[chip]!])) as Record<string, 1 | 2 | 3>;
      setState({ gains: { chips, top: topGain(chips, why, picked) }, gainsWeights: picked });
      haptics.success();
      setPhase('gainsSaved');
    };
    const footer =
      phase === 'gainsSaved' ? (
        <Button title={NEXT} onPress={() => setPhase('worries')} />
      ) : (
        <>
          {phase === 'gains' ? (
            <Button title={NEXT} onPress={() => setPhase(chips.length ? 'weights' : 'why')} />
          ) : phase === 'weights' ? (
            <Button title={NEXT} disabled={!weighed} onPress={() => setPhase('why')} />
          ) : (
            <Button title={G.button} onPress={save} />
          )}
          {skip}
        </>
      );
    return (
      <StepLayout footer={footer}>
        {phase === 'gains' ? (
          <>
            <Title>{G.title}</Title>
            <Txt variant="bodyLarge">{G.body}</Txt>
            <Chips options={G.chips} selected={gains} onToggle={(o) => setGains(toggle(gains, o))} />
            {otherOn ? <Field placeholder={G.otherPlaceholder} value={gainOther} onChangeText={setGainOther} maxLength={80} /> : null}
          </>
        ) : null}
        {phase === 'weights' ? (
          <>
            <Title>{G.weightTitle}</Title>
            <Txt variant="bodyLarge">{G.weightBody}</Txt>
            <ScalePicture items={chips.filter((chip) => weights[chip] !== undefined).map((chip) => ({ label: chip, weight: weights[chip]! }))} />
            {chips.map((chip) => (
              <View key={chip} style={{ gap: spacing.xs }}>
                <Txt variant="label">{chip}</Txt>
                <Segmented
                  options={WEIGHT_IDS.map((w) => ({ id: String(w) as '1' | '2' | '3', label: G.weights[w - 1] }))}
                  value={weights[chip] === undefined ? null : (String(weights[chip]) as '1' | '2' | '3')}
                  onChange={(v) => setWeights({ ...weights, [chip]: Number(v) as 1 | 2 | 3 })}
                />
              </View>
            ))}
          </>
        ) : null}
        {phase === 'why' || phase === 'gainsSaved' ? (
          <>
            {phase === 'gainsSaved' ? <Title>{G.title}</Title> : null}
            <Field label={G.fieldLabel} placeholder={G.placeholder} value={why} onChangeText={setWhy} maxLength={280} multiline />
          </>
        ) : null}
        {phase === 'gainsSaved' ? <Reply tone="win" text={G.reply} /> : null}
      </StepLayout>
    );
  }

  const W = B.worries;
  const otherOn = worries.includes(W.chips[9]);
  return (
    <StepLayout
      footer={
        phase === 'worriesSaved' ? (
          <Button title={NEXT} onPress={() => finish(step.id, onNext)} />
        ) : (
          <>
            <Button
              title={W.button}
              onPress={() => {
                const list = worries.filter((w) => w !== W.chips[8] && w !== W.chips[9]).concat(otherOn && worryOther.trim() ? [worryOther.trim()] : []);
                exercise.patch({ worries: list });
                haptics.success();
                setPhase('worriesSaved');
              }}
            />
            {skip}
          </>
        )
      }
    >
      <Title>{W.title}</Title>
      <Txt variant="bodyLarge">{W.body}</Txt>
      <Chips options={W.chips} selected={worries} onToggle={(o) => setWorries(exclusiveToggle(worries, o, W.chips[8]))} />
      {otherOn ? <Field placeholder={W.otherPlaceholder} value={worryOther} onChangeText={setWorryOther} maxLength={80} /> : null}
      {phase === 'worriesSaved' ? <Reply tone="win" text={W.reply} /> : null}
    </StepLayout>
  );
}

const HELP_IDS = ['check_in', 'no_offers', 'fun', 'be_there', 'private'] as const;
type BodyPhase = 'body' | 'bodySaved' | 'circle' | 'nobody' | 'person' | 'message' | 'messageSaved';

/** 3.3b Your body today, 3.3c Who's on your side?, 3.3d Pick one person, 3.3e What to say. */
export function BodyPeople({ step, onNext }: StepProps) {
  const K = exercises.bodyCheck;
  const S = exercises.supportCircle;
  const [phase, setPhase] = useState<BodyPhase>('body');
  const [vals, setVals] = useState<Record<string, number>>({});
  const [circle, setCircle] = useState<string[]>([]);
  const [name, setName] = useState(getState().supportPerson?.name ?? '');
  const [choice, setChoice] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const [help, setHelp] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const skip = <SkipButton stepId={step.id} onNext={onNext} />;
  const nobody = S.circle.chips[9];
  const supportName = name.trim() || S.fallbackName;
  const [day7] = useState(() => new Intl.DateTimeFormat(undefined, { weekday: 'long' }).format(day7DateAt({ now: Date.now() })));

  if (phase === 'body' || phase === 'bodySaved') {
    return (
      <StepLayout
        footer={
          phase === 'bodySaved' ? (
            <Button title={NEXT} onPress={() => setPhase('circle')} />
          ) : (
            <>
              <Button
                title={K.button}
                disabled={K.sliders.some((x) => vals[x.key] === undefined)}
                onPress={() => {
                  exercise.addBodyCheck({ sleep: vals.sleep, energy: vals.energy, mood: vals.mood, worry: vals.worry, focus: vals.focus, source: 'day3' });
                  haptics.success();
                  setPhase('bodySaved');
                }}
              />
              {skip}
            </>
          )
        }
      >
        <Title>{K.title}</Title>
        <Txt variant="bodyLarge">{K.body}</Txt>
        {K.sliders.map((x) => (
          <Slider key={x.key} label={x.label} ends={x.ends} value={vals[x.key] ?? null} onChange={(v) => setVals((o) => ({ ...o, [x.key]: v }))} />
        ))}
        {phase === 'bodySaved' ? <Reply tone="win" text={K.reply} /> : null}
      </StepLayout>
    );
  }

  if (phase === 'circle' || phase === 'nobody') {
    return (
      <StepLayout
        footer={
          phase === 'nobody' ? (
            <>
              <Button title={S.circle.buttons.coach} icon="message" variant="secondary" onPress={() => router.push('/coach')} />
              <Button title={S.circle.buttons.next} onPress={() => finish(step.id, onNext)} />
            </>
          ) : (
            <>
              <Button
                title={S.circle.button}
                disabled={!circle.length}
                onPress={() => {
                  exercise.patch((st) => ({ supportPerson: { name: '', message: '', ...st.supportPerson, circle } }));
                  setPhase(circle.includes(nobody) ? 'nobody' : 'person');
                }}
              />
              {skip}
            </>
          )
        }
      >
        <Title>{S.circle.title}</Title>
        <Txt variant="bodyLarge">{S.circle.body}</Txt>
        <Chips options={S.circle.chips} selected={circle} onToggle={(o) => setCircle(exclusiveToggle(circle, o, nobody))} />
        {phase === 'nobody' ? <Reply text={S.circle.replyNobody} /> : null}
      </StepLayout>
    );
  }

  if (phase === 'person') {
    return (
      <StepLayout
        footer={
          <>
            <Button title={S.person.button} onPress={() => setPhase('message')} />
            {skip}
          </>
        }
      >
        <Title>{S.person.title}</Title>
        <Txt variant="bodyLarge">{S.person.body}</Txt>
        <Field label={S.person.fieldLabel} value={name} onChangeText={setName} maxLength={40} autoComplete="off" textContentType="none" />
      </StepLayout>
    );
  }

  const M = S.message;
  const vars = { 'support name': supportName, 'Day 7 date': day7 };
  const save = () => {
    exercise.patch((st) => ({ supportPerson: { circle: st.supportPerson?.circle ?? circle, name: name.trim(), message: message.trim(), helpType: help === null ? undefined : HELP_IDS[help] } }));
    haptics.success();
    setPhase('messageSaved');
  };
  return (
    <StepLayout
      footer={
        phase === 'messageSaved' ? (
          <>
            <Button
              title={M.buttons.copy}
              icon={copied ? 'check' : 'share'}
              variant="secondary"
              disabled={!message.trim()}
              onPress={() => {
                void Clipboard.setStringAsync(message.trim()).then(() => setCopied(true)).catch(() => undefined);
              }}
            />
            <Button title={M.buttons.done} onPress={() => finish(step.id, onNext)} />
          </>
        ) : (
          <>
            <Button title={M.button} onPress={save} />
            {skip}
          </>
        )
      }
    >
      <Title>{fill(M.title, vars)}</Title>
      <Txt variant="bodyLarge">{M.body}</Txt>
      <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
        {M.options.map((o, i) => (
          <Choice
            key={o}
            label={fill(o, vars)}
            selected={choice === i}
            onPress={() => {
              setChoice(i);
              setMessage(i < 3 ? fill(o, vars) : '');
            }}
          />
        ))}
      </View>
      <Field label={M.editLabel} value={message} onChangeText={setMessage} multiline maxLength={400} />
      <Txt variant="label">{M.helpLabel}</Txt>
      <Chips options={M.help} selected={help === null ? [] : [M.help[help]]} onToggle={(o) => setHelp(M.help.indexOf(o as (typeof M.help)[number]))} />
      {phase === 'messageSaved' ? <Reply tone="win" text={fill(M.reply, vars)} /> : null}
    </StepLayout>
  );
}
