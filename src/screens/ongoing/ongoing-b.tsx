/**
 * Ongoing exercises 4 to 8: good things plan, event planner, decision chain,
 * problem solver and look back, with their follow-up screens. Copy: content/exercises_v2.md.
 */
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Chips, Choice, Field, Reply, Slider, Tick } from '@/components/controls';
import { PickerField } from '@/components/picker-field';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { days, exercises, exercisesE } from '@/content';
import { useNow } from '@/hooks/use-now';
import { haptics } from '@/lib/haptics';
import { afLast, showsAfCard } from '@/logic/af-drinks';
import { fill } from '@/logic/copy';
import {
  lookBackNeedsDoctor,
  lookBackWeek,
  lowEnjoymentTwoWeeks,
  mentionsSelfHarm,
  mostLinesBetter,
  programDayNumber,
  topByScore,
  topOption,
  wavesRidden,
} from '@/logic/exercises';
import { localDateKey } from '@/logic/time';
import { getState, useApp } from '@/store';
import { exercise } from '@/store/actions';
import { derive } from '@/store/derived';
import { spacing, useColors } from '@/theme';

import type { OngoingProps } from './ongoing-a';

const SAVE = exercises.diary.d4.save;
const DONE = exercises.supportCircle.message.buttons.done;
const NEXT = exercises.readiness.importance.button;
const toggle = (l: string[], v: string) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
const fmtDate = (d: Date | number) => new Intl.DateTimeFormat(undefined, { weekday: 'short', day: 'numeric', month: 'short' }).format(d);
const fmtTime = (d: Date) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
const isoDate = (d: Date) => localDateKey(d.getTime());
const fromIso = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
};

/* ---------- O4 Good things plan ---------- */

const GOOD_TYPES = ['fun', 'matters', 'people'] as const;

export function GoodThings({ onDone }: OngoingProps) {
  const G = exercises.goodThings;
  const [phase, setPhase] = useState<'enjoy' | 'pick' | 'saved'>('enjoy');
  const [interests, setInterests] = useState<string[]>(getState().interests);
  // First run (Day 8): the first body and helper.
  const firstRun = getState().goodThings.length === 0;
  const [slots, setSlots] = useState(() => GOOD_TYPES.map(() => ({ title: '', date: new Date(Date.now() + 86_400_000), time: new Date(2000, 0, 1, 19, 0) })));
  if (phase === 'enjoy') {
    return (
      <StepLayout
        footer={
          <Button
            title={G.enjoy.button}
            onPress={() => {
              exercise.patch({ interests });
              setPhase('pick');
            }}
          />
        }
      >
        <Title>{G.enjoy.title}</Title>
        <Txt variant="bodyLarge">{firstRun ? exercisesE.changes.goodThingsFirstBody : G.enjoy.body}</Txt>
        <Chips options={G.enjoy.chips} selected={interests} onToggle={(o) => setInterests(toggle(interests, o))} />
      </StepLayout>
    );
  }
  const set = (i: number, patch: Partial<(typeof slots)[number]>) => setSlots((x) => x.map((s, k) => (k === i ? { ...s, ...patch } : s)));
  return (
    <StepLayout
      footer={
        phase === 'saved' ? (
          <Button title={DONE} onPress={onDone} />
        ) : (
          <Button
            title={G.pick.button}
            disabled={!slots.some((s) => s.title.trim())}
            onPress={() => {
              exercise.addGoodThings(
                slots.flatMap((s, i) => {
                  if (!s.title.trim()) return [];
                  const at = new Date(s.date.getFullYear(), s.date.getMonth(), s.date.getDate(), s.time.getHours(), s.time.getMinutes()).getTime();
                  return [{ title: s.title.trim(), type: GOOD_TYPES[i], at }];
                }),
              );
              haptics.success();
              setPhase('saved');
            }}
          />
        )
      }
    >
      <Title>{G.pick.title}</Title>
      <Txt variant="callout" tone="soft">
        {firstRun ? exercisesE.changes.goodThingsFirstHelper : G.pick.helper}
      </Txt>
      {slots.map((s, i) => (
        <Card key={GOOD_TYPES[i]} style={{ gap: spacing.sm }}>
          <Field label={G.pick.slots[i]} value={s.title} onChangeText={(v) => set(i, { title: v })} maxLength={80} />
          {interests.length ? <Chips options={interests.filter((x) => x !== G.enjoy.chips[19])} selected={[s.title]} onToggle={(o) => set(i, { title: o })} /> : null}
          <PickerField label={G.pick.slots[i]} mode="date" value={s.date} display={fmtDate(s.date)} minimumDate={new Date()} onChange={(d) => set(i, { date: d })} />
          <PickerField label={G.pick.slots[i]} mode="time" value={s.time} display={fmtTime(s.time)} onChange={(d) => set(i, { time: d })} />
        </Card>
      ))}
      {phase === 'saved' ? <Reply tone="win" text={G.pick.reply} /> : null}
    </StepLayout>
  );
}

/** O4.3 After each one (the next morning). */
export function GoodThingReview({ onDone, itemId }: OngoingProps) {
  const G = exercises.goodThings.review;
  const item = useApp((s) => s.goodThings.find((g) => g.id === itemId) ?? s.goodThings.find((g) => !g.reviewed && g.at < Date.now()));
  const [enjoy, setEnjoy] = useState<number | null>(null);
  const [meaning, setMeaning] = useState<number | null>(null);
  const [notDone, setNotDone] = useState(false);
  const [saved, setSaved] = useState(false);
  if (!item) return <GoodThings onDone={onDone} />;
  const finish = () => {
    // Enjoyment of 2 or lower for 2 weeks in a row: the doctor card with its own top line.
    if (lowEnjoymentTwoWeeks(getState().goodThings, Date.now())) router.replace('/doctor-card?top=enjoy');
    else onDone();
  };
  return (
    <StepLayout
      footer={
        saved ? (
          <Button title={DONE} onPress={finish} />
        ) : (
          <Button
            title={SAVE}
            disabled={!notDone && (enjoy === null || meaning === null)}
            onPress={() => {
              exercise.reviewGoodThing(item.id, notDone ? null : enjoy, notDone ? null : meaning, !notDone);
              haptics.success();
              setSaved(true);
            }}
          />
        )
      }
    >
      <Title>{fill(G.title, { 'good thing': item.title })}</Title>
      {!notDone ? (
        <>
          <Slider label={G.s1} ends={G.ends} value={enjoy} onChange={setEnjoy} />
          <Slider label={G.s2} ends={G.ends} value={meaning} onChange={setMeaning} />
        </>
      ) : null}
      <Tick label={G.notDone} checked={notDone} onChange={setNotDone} />
      {saved ? <Reply tone={notDone ? 'tint' : 'win'} text={notDone ? G.replyNotDone : fill(G.reply, { 'top 3 by score': topByScore(getState().goodThings).join(', ') })} /> : null}
    </StepLayout>
  );
}

/* ---------- O5 Event planner ---------- */

export function EventPlanner({ onDone, itemId }: OngoingProps) {
  const E = exercises.eventPlanner;
  const s = getState();
  // "?item=type:Brunch" (My firsts "Make a full plan", monthly cards) pre-selects the event chip.
  const preset = itemId?.startsWith('type:') ? decodeURIComponent(itemId.slice(5)) : undefined;
  // "?item=date:YYYY-MM-DD" (the first-weekend card): the date is filled in.
  const presetDate = itemId?.startsWith('date:') ? fromIso(itemId.slice(5)) : undefined;
  const existing = preset || presetDate ? undefined : s.events.find((e) => e.id === itemId);
  const [phase, setPhase] = useState<'event' | 'plan' | 'saved'>('event');
  const [type, setType] = useState<string | null>(existing?.type ?? preset ?? null);
  const [date, setDate] = useState<Date>(existing ? fromIso(existing.date) : presetDate ?? new Date());
  const [risk, setRisk] = useState<number | null>(existing?.risk ?? null);
  const helped = s.events.map((e) => e.helped).filter(Boolean);
  const [plan, setPlan] = useState(existing?.plan ?? { drink: '', line: s.noLine ?? days.day5.sayNo.lines[0], who: '', leave: '', home: '' });
  const label = type ?? exercises.plans.events.chips[0];
  const set = (patch: Partial<typeof plan>) => setPlan((p) => ({ ...p, ...patch }));

  if (phase === 'event') {
    return (
      <StepLayout footer={<Button title={E.event.button} disabled={!type || risk === null} onPress={() => setPhase('plan')} />}>
        <Title>{E.event.title}</Title>
        <Chips options={existing && !(E.event.chips as readonly string[]).includes(existing.type) ? [existing.type, ...E.event.chips] : E.event.chips} selected={type ? [type] : []} onToggle={(o) => setType(o)} />
        <PickerField label={E.event.dateLabel} mode="date" value={date} display={fmtDate(date)} minimumDate={new Date()} onChange={setDate} />
        <Slider label={E.event.sliderLabel} ends={E.event.ends} value={risk} onChange={setRisk} />
      </StepLayout>
    );
  }
  const P = E.plan;
  const shopping = s.homePlaces?.shoppingList ?? [];
  return (
    <StepLayout
      footer={
        phase === 'saved' ? (
          <Button title={DONE} onPress={onDone} />
        ) : (
          <Button
            title={P.button}
            onPress={() => {
              const record = { type: label, date: isoDate(date), risk, plan, outcome: null, helped: '' };
              if (existing) exercise.updateEvent(existing.id, record);
              else exercise.addEvents([record]);
              haptics.success();
              setPhase('saved');
              if (showsAfCard([plan.drink], getState().afDrinksSeen)) router.push('/af-drinks');
            }}
          />
        )
      }
    >
      <Title>{fill(P.title, { event: label })}</Title>
      <Field label={P.drink} value={plan.drink} onChangeText={(v) => set({ drink: v })} maxLength={80} />
      {shopping.length || helped.length ? <Chips options={afLast([...new Set([...shopping, ...helped])])} selected={[plan.drink]} onToggle={(o) => set({ drink: o })} /> : null}
      <Field label={P.line} value={plan.line} onChangeText={(v) => set({ line: v })} maxLength={120} />
      <Field label={P.who} value={plan.who} onChangeText={(v) => set({ who: v })} maxLength={120} />
      <Field label={P.leave} value={plan.leave} onChangeText={(v) => set({ leave: v })} maxLength={60} />
      <Txt variant="label">{P.home}</Txt>
      <Chips options={P.homeChips} selected={plan.home ? [plan.home] : []} onToggle={(o) => set({ home: o })} />
      <Txt variant="caption" tone="soft">
        {P.helperHome}
      </Txt>
      {exercisesE.changes.eventHelpers[label] ? (
        <Txt variant="caption" tone="soft">
          {exercisesE.changes.eventHelpers[label]}
        </Txt>
      ) : null}
      {phase === 'saved' ? <Reply tone="win" text={fill(P.reply, { event: label })} /> : null}
    </StepLayout>
  );
}

/** O5.3 After the event (next morning), and the morning-of plan card. */
export function EventAfter({ onDone, itemId }: OngoingProps) {
  const A = exercises.eventPlanner.after;
  const event = useApp((s) => s.events.find((e) => e.id === itemId) ?? s.events.find((e) => e.outcome === null && e.date < localDateKey(Date.now())));
  const [pick, setPick] = useState<number | null>(null);
  const [helped, setHelped] = useState('');
  const [savedPlan, setSavedPlan] = useState(false);
  if (!event) return <EventPlanner onDone={onDone} />;
  const outcome = (['plan', 'hard', 'drank'] as const)[pick ?? 0];
  return (
    <StepLayout
      footer={
        pick === 0 ? (
          <>
            <Button title={A.savePlan} icon={savedPlan ? 'check' : undefined} variant="secondary" onPress={() => { exercise.updateEvent(event.id, { saved: true }); setSavedPlan(true); }} />
            <Button title={A.done} onPress={onDone} />
          </>
        ) : pick === 1 ? (
          <Button title={A.done} onPress={() => { exercise.updateEvent(event.id, { helped: helped.trim() }); onDone(); }} />
        ) : null
      }
    >
      <Title>{fill(A.question, { event: event.type })}</Title>
      <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
        {A.options.map((o, i) => (
          <Choice
            key={o}
            label={o}
            selected={pick === i}
            onPress={() => {
              setPick(i);
              exercise.updateEvent(event.id, { outcome: (['plan', 'hard', 'drank'] as const)[i] });
              // "I had a drink" opens the Slip flow.
              if (i === 2) router.replace('/slip');
            }}
          />
        ))}
      </View>
      {outcome === 'plan' && pick !== null ? <Reply tone="win" text={A.replyPlan} /> : null}
      {outcome === 'hard' ? (
        <>
          <Reply tone="win" text={A.replyHard} />
          <Field value={helped} onChangeText={setHelped} maxLength={200} multiline accessibilityLabel={A.replyHard} />
        </>
      ) : null}
    </StepLayout>
  );
}

/* ---------- O6 Decision chain ---------- */

export function DecisionChain({ onDone }: OngoingProps) {
  const D = exercises.decisionChain;
  const [kind, setKind] = useState<'slip' | 'close_call' | null>(null);
  const [steps, setSteps] = useState<string[]>(['']);
  const [phase, setPhase] = useState<'build' | 'exit' | 'saved'>('build');
  const [exitIndex, setExitIndex] = useState<number | null>(null);
  const [choice, setChoice] = useState('');
  if (!kind) {
    return (
      <StepLayout
        footer={
          <>
            <Button title={D.start.slip} onPress={() => setKind('slip')} />
            <Button title={D.start.closeCall} variant="secondary" onPress={() => setKind('close_call')} />
          </>
        }
      >
        <Title>{D.start.title}</Title>
        <Txt variant="bodyLarge">{D.start.body}</Txt>
      </StepLayout>
    );
  }
  const filled = steps.map((x) => x.trim()).filter(Boolean);
  if (phase === 'build') {
    return (
      <StepLayout
        footer={
          <>
            <Button title={D.build.add} variant="secondary" icon="plus" disabled={steps.length >= 6 || !steps[steps.length - 1].trim()} onPress={() => setSteps([...steps, ''])} />
            <Button title={D.build.done} disabled={!filled.length} onPress={() => setPhase('exit')} />
          </>
        }
      >
        <Title>{D.build.title}</Title>
        <Txt variant="bodyLarge">{D.build.body}</Txt>
        {steps.map((st, i) => (
          <Field
            key={i}
            label={i === 0 ? undefined : D.build.stepLabel}
            placeholder={D.build.placeholders[i % D.build.placeholders.length]}
            value={st}
            onChangeText={(v) => setSteps((x) => x.map((y, k) => (k === i ? v : y)))}
            maxLength={140}
            accessibilityLabel={i === 0 ? D.build.body : D.build.stepLabel}
          />
        ))}
      </StepLayout>
    );
  }
  const E = D.exit;
  return (
    <StepLayout
      footer={
        phase === 'saved' ? (
          <Button title={DONE} onPress={onDone} />
        ) : (
          <Button
            title={E.button}
            disabled={exitIndex === null || !choice.trim()}
            onPress={() => {
              exercise.addChain({ kind, steps: filled, exitIndex: exitIndex!, newChoice: choice.trim() }, { ifText: filled[exitIndex!], thenText: choice.trim() });
              haptics.success();
              setPhase('saved');
            }}
          />
        )
      }
    >
      <Title>{E.title}</Title>
      <Txt variant="bodyLarge">{E.body}</Txt>
      <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
        {filled.map((st, i) => (
          <Choice key={`${i}-${st}`} label={st} selected={exitIndex === i} onPress={() => setExitIndex(i)} />
        ))}
      </View>
      <Field label={E.fieldLabel} value={choice} onChangeText={setChoice} maxLength={140} />
      {phase === 'saved' ? (
        <>
          <Card tone="tint">
            <Txt variant="bodyStrong">{fill(D.plan, { step: filled[exitIndex ?? 0], 'new choice': choice.trim() })}</Txt>
          </Card>
          <Reply tone="win" text={E.reply} />
        </>
      ) : null}
    </StepLayout>
  );
}

/* ---------- O7 Problem solver ---------- */

type ProblemPhase = 'name' | 'options' | 'score' | 'step' | 'saved';

export function ProblemSolver({ onDone, itemId }: OngoingProps) {
  const P = exercises.problemSolver;
  const existing = getState().problems.find((p) => p.id === itemId);
  const [phase, setPhase] = useState<ProblemPhase>(existing ? 'step' : 'name');
  const [area, setArea] = useState<string | null>(existing?.area ?? null);
  const [text, setText] = useState(existing?.text ?? '');
  const [options, setOptions] = useState<string[]>(existing?.options.map((o) => o.text) ?? ['']);
  const [scores, setScores] = useState<Record<number, number>>(() => Object.fromEntries((existing?.options ?? []).map((o, i) => [i, o.score])));
  const [first, setFirst] = useState('');
  const [due, setDue] = useState(new Date(Date.now() + 2 * 86_400_000));
  // Self-harm words in any free text open the crisis card (same list as the coach chat).
  const guard = (...texts: string[]) => {
    if (texts.some(mentionsSelfHarm)) {
      router.push('/crisis');
      return true;
    }
    return false;
  };
  const opts = options.map((o) => o.trim()).filter(Boolean);
  const scored = opts.map((o, i) => ({ text: o, score: scores[i] ?? 0 }));

  if (phase === 'name') {
    return (
      <StepLayout footer={<Button title={P.name1.button} disabled={!area} onPress={() => { if (!guard(text)) setPhase('options'); }} />}>
        <Title>{P.name1.title}</Title>
        <Chips options={P.name1.chips} selected={area ? [area] : []} onToggle={(o) => setArea(o)} />
        <Field label={P.name1.fieldLabel} placeholder={P.name1.placeholder} value={text} onChangeText={setText} multiline maxLength={200} />
      </StepLayout>
    );
  }
  if (phase === 'options') {
    return (
      <StepLayout footer={<Button title={P.options.button} disabled={!opts.length} onPress={() => { if (!guard(...opts)) setPhase('score'); }} />}>
        <Title>{P.options.title}</Title>
        <Txt variant="bodyLarge">{P.options.body}</Txt>
        {options.map((o, i) => (
          <Field
            key={i}
            label={fill(P.options.fieldLabel, { n: i + 1 })}
            value={o}
            onChangeText={(v) => setOptions((x) => {
              const next = x.map((y, k) => (k === i ? v : y));
              return next[next.length - 1].trim() && next.length < 5 ? [...next, ''] : next;
            })}
            maxLength={120}
          />
        ))}
      </StepLayout>
    );
  }
  if (phase === 'score') {
    return (
      <StepLayout footer={<Button title={P.score.button} disabled={opts.some((_, i) => scores[i] === undefined)} onPress={() => setPhase('step')} />}>
        <Title>{P.score.title}</Title>
        {opts.map((o, i) => (
          <Slider key={`${i}-${o}`} label={o} ends={P.score.ends} value={scores[i] ?? null} onChange={(v) => setScores((x) => ({ ...x, [i]: v }))} />
        ))}
      </StepLayout>
    );
  }
  const S = P.step;
  const top = topOption(scored) ?? opts[0] ?? '';
  return (
    <StepLayout
      footer={
        phase === 'saved' ? (
          <Button title={DONE} onPress={onDone} />
        ) : (
          <Button
            title={S.button}
            disabled={!first.trim()}
            onPress={() => {
              if (guard(first)) return;
              if (existing) exercise.updateProblem(existing.id, { firstStep: first.trim(), due: isoDate(due), review: null });
              else exercise.addProblem({ area: area ?? '', text: text.trim(), options: scored, firstStep: first.trim(), due: isoDate(due) });
              haptics.success();
              setPhase('saved');
            }}
          />
        )
      }
    >
      <Title>{S.title}</Title>
      <Txt variant="bodyLarge">{fill(S.body, { 'top option': top })}</Txt>
      <Field label={S.fieldLabel} value={first} onChangeText={setFirst} maxLength={140} />
      <PickerField label={S.dateLabel} mode="date" value={due} display={fmtDate(due)} minimumDate={new Date()} onChange={setDue} />
      {phase === 'saved' ? <Reply tone="win" text={fill(S.reply, { date: fmtDate(due) })} /> : null}
    </StepLayout>
  );
}

/** O7.5 Review on the chosen date, then back to O7.4. */
export function ProblemReview({ onDone, itemId }: OngoingProps) {
  const R = exercises.problemSolver.review;
  const problem = useApp((s) => s.problems.find((p) => p.id === itemId) ?? s.problems.find((p) => p.review === null && p.due <= localDateKey(Date.now())));
  const [pick, setPick] = useState<number | null>(null);
  const [why, setWhy] = useState('');
  const [again, setAgain] = useState(false);
  if (!problem) return <ProblemSolver onDone={onDone} />;
  if (again) return <ProblemSolver onDone={onDone} itemId={problem.id} />;
  const replies = [R.replyDone, R.replyPartly, R.replyNotYet];
  return (
    <StepLayout footer={pick !== null ? <Button title={NEXT} onPress={() => { if (pick === 1 && mentionsSelfHarm(why)) { router.push('/crisis'); return; } setAgain(true); }} /> : null}>
      <Title>{fill(R.question, { 'first step': problem.firstStep })}</Title>
      <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
        {R.options.map((o, i) => (
          <Choice key={o} label={o} selected={pick === i} onPress={() => { setPick(i); exercise.updateProblem(problem.id, { review: (['done', 'partly', 'not_yet'] as const)[i] }); }} />
        ))}
      </View>
      {pick !== null ? <Reply text={replies[pick]} /> : null}
      {pick === 1 ? <Field value={why} onChangeText={setWhy} multiline maxLength={200} accessibilityLabel={R.replyPartly} /> : null}
    </StepLayout>
  );
}

/* ---------- O8 Look back ---------- */

const BODY_KEYS = ['sleep', 'energy', 'mood', 'worry', 'focus'] as const;

export function LookBack({ onDone }: OngoingProps) {
  const L = exercises.lookBack;
  const B = exercises.bodyCheck;
  const R = exercises.readiness;
  const c = useColors();
  const now = useNow(60_000);
  const s = useApp((x) => x);
  const d = derive(s, now);
  const day7 = s.program.completedAt[7];
  const week = day7 !== undefined ? lookBackWeek(programDayNumber(day7, now)) : 4;
  const [phase, setPhase] = useState<'rate' | 'change' | 'saved'>('rate');
  const [vals, setVals] = useState<Record<string, number>>({});
  const [proud, setProud] = useState('');
  const set = (k: string, v: number) => setVals((x) => ({ ...x, [k]: v }));
  const day3 = s.bodyCheck.find((b) => b.source === 'day3');
  const before = { importance: s.readiness.importance, confidence: s.readiness.confidence, ...(day3 ?? {}) };
  const keys = ['importance', 'confidence', ...BODY_KEYS] as const;

  if (phase === 'rate') {
    return (
      <StepLayout footer={<Button title={L.rate.button} disabled={keys.some((k) => vals[k] === undefined)} onPress={() => setPhase('change')} />}>
        <Title>{fill(L.rate.title, { 'week number': week })}</Title>
        <Txt variant="bodyLarge">{L.rate.body}</Txt>
        <Slider label={R.importance.sliderLabel} ends={R.importance.ends} value={vals.importance ?? null} onChange={(v) => set('importance', v)} />
        <Slider label={R.confidence.sliderLabel} ends={R.confidence.ends} value={vals.confidence ?? null} onChange={(v) => set('confidence', v)} />
        {B.sliders.map((x) => (
          <Slider key={x.key} label={x.label} ends={x.ends} value={vals[x.key] ?? null} onChange={(v) => set(x.key, v)} />
        ))}
      </StepLayout>
    );
  }
  const C = L.change;
  const better = mostLinesBetter(before, vals);
  const doctor = lookBackNeedsDoctor(vals.mood, vals.worry);
  const show = (v: number | undefined) => (v === undefined ? '' : String(v));
  return (
    <StepLayout
      footer={
        phase === 'saved' ? (
          <>
            {doctor ? <Button title={C.doctor} variant="secondary" onPress={() => router.push('/doctor-card?top=lookBack')} /> : null}
            {!better ? <Button title={C.coach} variant="secondary" icon="message" onPress={() => router.push('/coach')} /> : null}
            {!better && !doctor ? <Button title={C.doctor} variant="secondary" onPress={() => router.push('/clinics')} /> : null}
            <Button title={DONE} onPress={onDone} />
          </>
        ) : (
          <Button
            title={C.button}
            onPress={() => {
              exercise.patch((st) => ({
                readinessHistory: [...st.readinessHistory, { importance: vals.importance, confidence: vals.confidence, at: Date.now(), week }],
                bodyCheck: [...st.bodyCheck, { sleep: vals.sleep, energy: vals.energy, mood: vals.mood, worry: vals.worry, focus: vals.focus, at: localDateKey(Date.now()), source: `week${week}` as 'week4' }],
                proudest: proud.trim() ? [...st.proudest, { text: proud.trim(), week }] : st.proudest,
              }));
              haptics.success();
              setPhase('saved');
            }}
          />
        )
      }
    >
      <Title>{C.title}</Title>
      <Card style={{ gap: spacing.xs }}>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 1 }} />
          <Txt variant="label" tone="soft" style={{ width: 64, textAlign: 'center' }}>{C.before}</Txt>
          <Txt variant="label" tone="soft" style={{ width: 64, textAlign: 'center' }}>{C.now}</Txt>
        </View>
        {keys.map((k, i) => (
          <View key={k} style={{ flexDirection: 'row', alignItems: 'center', minHeight: 36, borderTopWidth: 1, borderTopColor: c.border }}>
            <Txt variant="body" style={{ flex: 1 }}>{C.rows[i]}</Txt>
            <Txt variant="bodyStrong" style={{ width: 64, textAlign: 'center', fontVariant: ['tabular-nums'] }}>{show(before[k])}</Txt>
            <Txt variant="bodyStrong" tone="primary" style={{ width: 64, textAlign: 'center', fontVariant: ['tabular-nums'] }}>{show(vals[k])}</Txt>
          </View>
        ))}
      </Card>
      <Txt variant="callout" tone="soft">
        {fill(C.line, { 'day X': d.daysFree, 'money saved': d.savedText, 'waves ridden': wavesRidden([...s.urgeWait, ...s.urgeSurf, ...(s.evening?.testRun ? [{ before: s.evening.testRun.peak, after: s.evening.testRun.after }] : [])]) })}
      </Txt>
      {week === 4 && s.firstWeekendMorning !== undefined ? (
        <Txt variant="callout" tone="soft">
          {fill(exercisesE.changes.firstWeekendLine, { score: s.firstWeekendMorning })}
        </Txt>
      ) : null}
      <Field label={C.fieldLabel} value={proud} onChangeText={setProud} maxLength={200} multiline />
      {phase === 'saved' ? <Reply tone={better ? 'win' : 'tint'} text={better ? fill(C.replyBetter, { 'day X': d.daysFree }) : C.replyWorse} /> : null}
      {phase === 'saved' && doctor ? (
        <Card tone="sos">
          <Txt variant="bodyStrong" style={{ color: c.onSosSoft }}>{L.doctorLine}</Txt>
        </Card>
      ) : null}
    </StepLayout>
  );
}
