/**
 * Day 0 "How ready am I?" (0.5b, 0.5c, 0.6c), the Day 1 "Before we start Day 1"
 * screens (0.5d, 0.5e), Day 1 "My trigger map" (1.3b to 1.3e) and the 10-minute
 * wait timer. Copy: content/exercises_v2.md via src/content/exercises.ts.
 */
import { useState } from 'react';
import { Switch, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Paragraphs } from '@/components/copy-text';
import { Chips, Field, Reply, Slider } from '@/components/controls';
import { CountdownTimer, RankList } from '@/components/exercise-controls';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { days, exercises } from '@/content';
import { haptics } from '@/lib/haptics';
import { fill } from '@/logic/copy';
import { orderByStrength } from '@/logic/exercises';
import { getState, useApp } from '@/store';
import { exercise } from '@/store/actions';
import { spacing, useColors } from '@/theme';

import type { StepProps } from '../lesson/types';
import { finish, SectionLabel, SkipButton } from './common';

const R = exercises.readiness;
const NEXT = R.importance.button;

/** 0.5b How much does this matter? then 0.5c Why that number? */
export function Importance({ onNext }: StepProps) {
  const saved = getState().readiness;
  const [value, setValue] = useState<number | null>(saved.importance ?? null);
  const [phase, setPhase] = useState<'slider' | 'reason'>('slider');
  const [reason, setReason] = useState(saved.importanceReason ?? '');
  if (phase === 'slider') {
    const I = R.importance;
    return (
      <StepLayout
        footer={
          <Button
            title={I.button}
            disabled={value === null}
            onPress={() => {
              exercise.saveReadiness({ importance: value! });
              setPhase('reason');
            }}
          />
        }
      >
        <Title>{I.title}</Title>
        <Txt variant="bodyLarge">{I.body}</Txt>
        <Slider label={I.sliderLabel} ends={I.ends} value={value} onChange={setValue} />
      </StepLayout>
    );
  }
  const C = R.reason;
  return (
    <StepLayout
      footer={
        <>
          <Button
            title={C.next}
            onPress={() => {
              if (reason.trim()) exercise.saveReadiness({ importanceReason: reason.trim().slice(0, 280) });
              onNext();
            }}
          />
          <Button title={C.skip} variant="ghost" onPress={onNext} />
        </>
      }
    >
      <Title>{fill(C.title, { importance: value ?? 0 })}</Title>
      <Txt variant="bodyLarge">{value === 0 ? C.questionZero : fill(C.question, { importance: value ?? 0 })}</Txt>
      <Txt variant="callout" tone="soft">
        {C.helper}
      </Txt>
      <Field multiline placeholder={C.placeholder} value={reason} onChangeText={setReason} maxLength={280} accessibilityLabel={C.helper} />
    </StepLayout>
  );
}

/** 0.6c Your drink diary (read card with a switch). */
export function DiarySetup({ onNext }: StepProps) {
  const D = R.diarySetup;
  const c = useColors();
  const wake = useApp((s) => s.numbers?.wakeTime) || '7:00';
  const [on, setOn] = useState(getState().diaryReminderOn);
  const [done, setDone] = useState(false);
  const label = fill(D.switchLabel, { 'wake-up time': wake });
  return (
    <StepLayout
      footer={
        done ? (
          <Button title={NEXT} onPress={onNext} />
        ) : (
          <Button
            title={D.button}
            onPress={() => {
              exercise.patch({ diaryReminderOn: on });
              haptics.success();
              setDone(true);
            }}
          />
        )
      }
    >
      <Title>{D.title}</Title>
      <Paragraphs lines={D.body} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 60 }}>
        <Txt variant="body" style={{ flex: 1 }}>
          {label}
        </Txt>
        <Switch
          value={on}
          onValueChange={(v) => {
            haptics.select();
            setOn(v);
          }}
          accessibilityLabel={label}
          trackColor={{ true: c.primary, false: c.surfaceSunk }}
          thumbColor={process.env.EXPO_OS === 'android' ? (on ? c.onPrimary : c.surface) : undefined}
          ios_backgroundColor={c.surfaceSunk}
        />
      </View>
      {done ? <Reply tone="win" text={D.reply} /> : null}
    </StepLayout>
  );
}

const HELP_IDS = ['craving_tools', 'evening_plan', 'support', 'sleep', 'say_no', 'doctor', 'fewer_drinks_home', 'other'] as const;

/** "Before we start Day 1": 0.5d How sure do you feel? then 0.5e What would help? */
export function ReadyCheck({ step, onNext }: StepProps) {
  const saved = getState().readiness;
  const [value, setValue] = useState<number | null>(saved.confidence ?? null);
  const [phase, setPhase] = useState<'slider' | 'chips' | 'done'>('slider');
  const [picked, setPicked] = useState<string[]>(saved.helpChips.map((id) => R.help.chips[HELP_IDS.indexOf(id as (typeof HELP_IDS)[number])]).filter(Boolean));
  const [other, setOther] = useState(saved.helpOther ?? '');
  const H = R.help;
  if (phase === 'slider') {
    const C = R.confidence;
    return (
      <StepLayout
        footer={
          <>
            <Button
              title={C.button}
              disabled={value === null}
              onPress={() => {
                exercise.saveReadiness({ confidence: value! });
                setPhase('chips');
              }}
            />
            <SkipButton stepId={step.id} onNext={onNext} />
          </>
        }
      >
        <SectionLabel>{R.topLine}</SectionLabel>
        <Title>{C.title}</Title>
        <Slider label={C.sliderLabel} ends={C.ends} value={value} onChange={setValue} />
      </StepLayout>
    );
  }
  const otherOn = picked.includes(H.chips[7]);
  const doctor = picked.includes(H.chips[5]);
  return (
    <StepLayout
      footer={
        phase === 'done' ? (
          <Button title={NEXT} onPress={() => finish(step.id, onNext)} />
        ) : (
          <Button
            title={H.button}
            onPress={() => {
              const ids = picked.map((p) => HELP_IDS[H.chips.indexOf(p as (typeof H.chips)[number])]);
              exercise.saveReadiness({ helpChips: ids, helpOther: otherOn ? other.trim() || undefined : undefined });
              haptics.success();
              setPhase('done');
            }}
          />
        )
      }
    >
      <Title>{H.title}</Title>
      <Txt variant="bodyLarge">{H.body}</Txt>
      <Chips options={H.chips} selected={picked} onToggle={(o) => setPicked((p) => (p.includes(o) ? p.filter((x) => x !== o) : [...p, o]))} />
      {otherOn ? <Field placeholder={H.otherPlaceholder} value={other} onChangeText={setOther} maxLength={80} /> : null}
      {phase === 'done' ? <Reply tone="win" text={doctor ? H.replyDoctor : H.reply} /> : null}
    </StepLayout>
  );
}

type MapPhase = { kind: 'pick' } | { kind: 'strength' } | { kind: 'order' } | { kind: 'details'; i: number } | { kind: 'map'; saved: boolean };

/** 1.3b to 1.3e: rate, rank and describe the triggers from 1.2, then the map. */
export function TriggerMap({ step, onNext }: StepProps) {
  const T = exercises.triggerMap;
  const options = days.day1.triggers.options as readonly string[];
  const start = getState().triggers;
  const [list, setList] = useState<string[]>(start);
  const [phase, setPhase] = useState<MapPhase>(start.length ? { kind: 'strength' } : { kind: 'pick' });
  const [strength, setStrength] = useState<Record<string, number>>({});
  const [order, setOrder] = useState<string[]>([]);
  const [details, setDetails] = useState<Record<string, { when: string[]; feeling: string[]; next: string[] }>>({});
  const skip = <SkipButton stepId={step.id} onNext={onNext} />;
  const toggle = (l: string[], v: string) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);

  if (phase.kind === 'pick') {
    return (
      <StepLayout
        footer={
          <>
            <Button title={T.strength.button} disabled={!list.length} onPress={() => setPhase({ kind: 'strength' })} />
            {skip}
          </>
        }
      >
        <Title>{T.strength.title}</Title>
        <Txt variant="bodyLarge">{T.strength.noTriggers}</Txt>
        <Chips options={options} selected={list} onToggle={(o) => setList(toggle(list, o))} />
      </StepLayout>
    );
  }

  if (phase.kind === 'strength') {
    return (
      <StepLayout
        footer={
          <>
            <Button
              title={T.strength.button}
              disabled={list.some((t) => strength[t] === undefined)}
              onPress={() => {
                setOrder(orderByStrength(list.map((label) => ({ label, strength: strength[label] }))).map((t) => t.label));
                setPhase({ kind: 'order' });
              }}
            />
            {skip}
          </>
        }
      >
        <Title>{T.strength.title}</Title>
        <Txt variant="bodyLarge">{T.strength.body}</Txt>
        {list.map((t) => (
          <Slider key={t} label={t} ends={T.strength.ends} value={strength[t] ?? null} onChange={(v) => setStrength((x) => ({ ...x, [t]: v }))} />
        ))}
      </StepLayout>
    );
  }

  if (phase.kind === 'order') {
    return (
      <StepLayout
        footer={
          <>
            <Button title={T.order.button} onPress={() => setPhase({ kind: 'details', i: 0 })} />
            {skip}
          </>
        }
      >
        <Title>{T.order.title}</Title>
        <Txt variant="bodyLarge">{T.order.body}</Txt>
        <Txt variant="callout" tone="soft">
          {T.order.helper}
        </Txt>
        <RankList items={order} onChange={setOrder} />
      </StepLayout>
    );
  }

  const top = order.slice(0, 3);
  const D = T.details;
  if (phase.kind === 'details') {
    const name = top[phase.i];
    const d = details[name] ?? { when: [], feeling: [], next: [] };
    const set = (key: 'when' | 'feeling' | 'next', v: string) => setDetails((x) => ({ ...x, [name]: { ...d, [key]: toggle(d[key], v) } }));
    return (
      <StepLayout
        key={name}
        footer={
          <>
            <Button title={D.button} onPress={() => setPhase(phase.i + 1 < top.length ? { kind: 'details', i: phase.i + 1 } : { kind: 'map', saved: false })} />
            {skip}
          </>
        }
      >
        <Title>{name}</Title>
        <Txt variant="label">{D.whenLabel}</Txt>
        <Chips options={D.when} selected={d.when} onToggle={(o) => set('when', o)} />
        <Txt variant="label">{D.feelingLabel}</Txt>
        <Chips options={D.feeling} selected={d.feeling} onToggle={(o) => set('feeling', o)} />
        <Txt variant="label">{D.nextLabel}</Txt>
        <Chips options={D.next} selected={d.next} onToggle={(o) => set('next', o)} />
      </StepLayout>
    );
  }

  const M = T.map;
  const vars: Record<string, string | number> = {};
  top.forEach((t, i) => {
    vars[`trigger ${i + 1}`] = t;
    vars[`strength ${i + 1}`] = strength[t] ?? 0;
    vars[`when ${i + 1}`] = (details[t]?.when ?? []).join(', ');
    vars[`feeling ${i + 1}`] = (details[t]?.feeling ?? []).join(', ');
  });
  const rows = M.rows.slice(0, top.length).map((r) => fill(r, vars).replace(/( · )+$/g, '').replace(/ · (?= ·)/g, ''));
  return (
    <StepLayout
      footer={
        phase.saved ? (
          <Button title={NEXT} onPress={() => finish(step.id, onNext)} />
        ) : (
          <>
            <Button
              title={M.button}
              onPress={() => {
                exercise.patch({
                  triggerMap: order.map((label, i) => ({
                    id: label,
                    label,
                    strength: strength[label] ?? 0,
                    rank: i + 1,
                    when: i < 3 ? details[label]?.when ?? [] : [],
                    feeling: i < 3 ? details[label]?.feeling ?? [] : [],
                    next: i < 3 ? details[label]?.next ?? [] : [],
                    source: 'day1' as const,
                  })),
                });
                haptics.success();
                setPhase({ kind: 'map', saved: true });
              }}
            />
            {skip}
          </>
        )
      }
    >
      <Title>{M.title}</Title>
      <Card style={{ gap: spacing.sm }}>
        <Txt variant="bodyStrong">{M.top}</Txt>
        {rows.map((r, i) => (
          <Txt key={r} variant="body">{`${i + 1}. ${r}`}</Txt>
        ))}
      </Card>
      <Txt variant="bodyLarge">{M.outro}</Txt>
      {phase.saved ? <Reply tone="win" text={M.reply} /> : null}
    </StepLayout>
  );
}

/** The 10-minute wait: rate, wait 10:00, rate again. Saves to urgeWait (also used by O1 and Day 6). */
export function WaitTimer({ onDone }: { onDone: () => void }) {
  const W = exercises.waitTimer;
  const [before, setBefore] = useState<number | null>(null);
  const [after, setAfter] = useState<number | null>(null);
  const [phase, setPhase] = useState<'before' | 'timer' | 'after' | 'done'>('before');
  return (
    <StepLayout
      footer={
        phase === 'before' ? (
          <Button title={exercises.evening.testRun.button} icon="clock" disabled={before === null} onPress={() => setPhase('timer')} />
        ) : phase === 'after' ? (
          <Button
            title={exercises.diary.d4.save}
            disabled={after === null}
            onPress={() => {
              exercise.logUrgeWait(before!, after!);
              haptics.success();
              setPhase('done');
            }}
          />
        ) : phase === 'done' ? (
          <Button title={exercises.supportCircle.message.buttons.done} onPress={onDone} />
        ) : null
      }
    >
      <Title>{W.title}</Title>
      {phase === 'before' ? <Slider label={W.before} ends={W.ends} value={before} onChange={setBefore} /> : null}
      {phase === 'timer' ? (
        <>
          <CountdownTimer seconds={600} running onDone={() => setPhase('after')} />
          <Txt variant="bodyLarge" style={{ textAlign: 'center' }}>
            {W.line}
          </Txt>
        </>
      ) : null}
      {phase === 'after' ? <Slider label={W.after} ends={W.ends} value={after} onChange={setAfter} /> : null}
      {phase === 'done' ? <Reply tone="win" text={fill(W.reply, { before: before ?? 0, after: after ?? 0 })} /> : null}
    </StepLayout>
  );
}
