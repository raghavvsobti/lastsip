/**
 * Ongoing exercises 9 to 11: My firsts (O9), Values check (O10) and My plan if things go
 * wrong (O11). Copy: content/exercises_v2.md (src/content/exercises-e.ts).
 */
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Chips, Field, Reply, Slider, Tick } from '@/components/controls';
import { PickerField } from '@/components/picker-field';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { exercises, exercisesE } from '@/content';
import { haptics } from '@/lib/haptics';
import { fill } from '@/logic/copy';
import { firstWeekendDate } from '@/logic/home-cards';
import { mentionsSelfHarm } from '@/logic/exercises';
import { localDateKey } from '@/logic/time';
import { getState, useApp } from '@/store';
import { eActions } from '@/store/e-actions';
import { spacing } from '@/theme';

import type { OngoingProps } from './ongoing-a';

const toggle = (l: string[], v: string) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
const fmtDate = (d: Date | number) => new Intl.DateTimeFormat(undefined, { weekday: 'short', day: 'numeric', month: 'short' }).format(d);
const firstName = (label: string) => label.replace(/^First /, '').toLowerCase();

/* ---------- O9 My firsts ---------- */

export function Firsts({ onDone, itemId }: OngoingProps) {
  const F = exercisesE.firsts;
  const s = getState();
  // Round 2 (Day 77) hides firsts the user has already got through.
  const round2 = s.firsts.length > 0;
  const doneLabels = s.firsts.filter((f) => f.outcome).map((f) => f.label);
  const chips = F.list.chips.filter((c) => !doneLabels.includes(c));
  // "?item=first-weekend" (the Home card "Plan my weekend"): First weekend, dated, straight to the plan.
  const weekendLabel = F.list.chips.find((c) => /weekend/i.test(c)) ?? 'First weekend';
  const preset = itemId === 'first-weekend' && s.program.completedAt[7] !== undefined;
  const [phase, setPhase] = useState<'list' | 'plan' | 'saved'>(preset ? 'plan' : 'list');
  const [tomorrow] = useState(() => Date.now() + 86_400_000);
  const [picked, setPicked] = useState<string[]>(preset ? [weekendLabel] : []);
  const [otherOn, setOtherOn] = useState(false);
  const [other, setOther] = useState('');
  const [plans, setPlans] = useState<Record<string, { chip: string; text: string; date: Date; unsure: boolean }>>(() =>
    preset ? { [weekendLabel]: { chip: '', text: '', date: new Date(firstWeekendDate(s.program.completedAt[7]!, s.numbers?.drinkDays)), unsure: false } } : {},
  );
  const labels = [...picked, ...(otherOn && other.trim() ? [other.trim()] : [])];
  const support = s.plan24?.supportName || s.supportPerson?.name || exercises.supportCircle.fallbackName;
  const rowOf = (l: string) => plans[l] ?? { chip: '', text: '', date: new Date(tomorrow), unsure: false };
  const setRow = (l: string, patch: Partial<ReturnType<typeof rowOf>>) => setPlans((p) => ({ ...p, [l]: { ...rowOf(l), ...patch } }));

  if (phase === 'list') {
    return (
      <StepLayout footer={<Button title={F.list.button} disabled={!labels.length} onPress={() => setPhase('plan')} />}>
        <Title>{round2 ? F.list.titleRound2 : F.list.title}</Title>
        <Txt variant="bodyLarge">{F.list.body}</Txt>
        <Chips options={[...chips, F.list.other]} selected={otherOn ? [...picked, F.list.other] : picked} onToggle={(o) => (o === F.list.other ? setOtherOn(!otherOn) : setPicked(toggle(picked, o)))} />
        {otherOn ? <Field placeholder={F.list.otherPlaceholder} value={other} onChangeText={setOther} maxLength={60} /> : null}
      </StepLayout>
    );
  }
  return (
    <StepLayout
      footer={
        phase === 'saved' ? (
          <Button title={exercises.supportCircle.message.buttons.done} onPress={onDone} />
        ) : (
          <Button
            title={F.plan.button}
            onPress={() => {
              eActions.saveFirsts(
                labels.map((l) => {
                  const r = rowOf(l);
                  return {
                    label: l,
                    // "First weekend" with no date is set later to the first weekend drinking day (Home card rule).
                    date: r.unsure ? null : localDateKey(r.date.getTime()),
                    ifThen: [fill(r.chip, { 'support name': support }), r.text.trim()].filter(Boolean).join('. '),
                  };
                }),
              );
              haptics.success();
              setPhase('saved');
            }}
          />
        )
      }
    >
      <Title>{F.plan.title}</Title>
      <Txt variant="callout" tone="soft">{F.plan.helper}</Txt>
      {labels.map((l) => {
        const r = rowOf(l);
        const big = F.bigEvents[l];
        return (
          <Card key={l} style={{ gap: spacing.sm }}>
            <Txt variant="bodyStrong">{fill(F.plan.rowLabel, { first: firstName(l) })}</Txt>
            <Chips options={F.plan.chips.map((x) => fill(x, { 'support name': support }))} selected={r.chip ? [r.chip] : []} onToggle={(o) => setRow(l, { chip: r.chip === o ? '' : o })} />
            <Field value={r.text} onChangeText={(v) => setRow(l, { text: v })} maxLength={120} accessibilityLabel={l} />
            {r.unsure ? null : <PickerField label={F.plan.dateLabel} mode="date" value={r.date} display={fmtDate(r.date)} minimumDate={new Date()} onChange={(d) => setRow(l, { date: d })} />}
            <Tick label={F.plan.notSure} checked={r.unsure} onChange={(v) => setRow(l, { unsure: v })} />
            {big ? <Button title={F.plan.fullPlan} variant="secondary" size="md" onPress={() => router.push(`/ongoing/event-planner?item=type:${encodeURIComponent(big)}`)} /> : null}
          </Card>
        );
      })}
      {phase === 'saved' ? <Reply tone="win" text={F.plan.reply} /> : null}
    </StepLayout>
  );
}

/** O9.3 After each first (the next morning). */
export function FirstAfter({ onDone, itemId }: OngoingProps) {
  const F = exercisesE.firsts;
  const first = useApp((s) => s.firsts.find((f) => f.id === itemId));
  const [pick, setPick] = useState<number | null>(null);
  const [helped, setHelped] = useState('');
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (!first) onDone();
  }, [first, onDone]);
  if (!first) return null;
  const label = firstName(first.label);
  return (
    <StepLayout
      footer={
        pick === 0 ? <Button title={F.after.done} onPress={() => { eActions.answerFirst(first.id, F.after.options[0]); onDone(); }} /> :
        pick === 1 ? <Button title={F.after.done} onPress={() => { eActions.answerFirst(first.id, [F.after.options[1], helped.trim()].filter(Boolean).join(': ')); onDone(); }} /> :
        null
      }
    >
      <Title>{fill(F.after.question, { first: label })}</Title>
      <View style={{ gap: spacing.sm }}>
        {F.after.options.map((o, i) => (
          <Button
            key={o}
            title={o}
            variant={pick === i ? 'primary' : 'secondary'}
            onPress={() => {
              if (i === 2) {
                eActions.answerFirst(first.id, o);
                router.replace('/slip');
              } else {
                setPick(i);
                setSaved(true);
              }
            }}
          />
        ))}
      </View>
      {saved && pick === 0 ? <Reply tone="win" text={F.after.replyEasy} /> : null}
      {saved && pick === 1 ? (
        <>
          <Reply tone="win" text={F.after.replyHard} />
          <Field value={helped} onChangeText={setHelped} maxLength={200} multiline accessibilityLabel={F.after.replyHard} />
        </>
      ) : null}
    </StepLayout>
  );
}

/* ---------- O10 Values check ---------- */

export function ValuesCheck({ onDone }: OngoingProps) {
  const V = exercisesE.valuesCheck;
  const [phase, setPhase] = useState<'pick' | 'small' | 'saved'>('pick');
  const [picked, setPicked] = useState<string[]>([]);
  const [otherOn, setOtherOn] = useState(false);
  const [other, setOther] = useState('');
  const [rows, setRows] = useState<Record<string, { action: string; score: number | null }>>({});
  const values = [...picked, ...(otherOn && other.trim() ? [other.trim()] : [])].slice(0, 3);
  const row = (v: string) => rows[v] ?? { action: '', score: null };
  const setRow = (v: string, patch: Partial<{ action: string; score: number | null }>) => setRows((r) => ({ ...r, [v]: { ...row(v), ...patch } }));
  const allLow = values.length > 0 && values.every((v) => (row(v).score ?? 10) <= 3);

  if (phase === 'pick') {
    const full = values.length >= 3;
    return (
      <StepLayout footer={<Button title={V.pick.button} disabled={!values.length} onPress={() => setPhase('small')} />}>
        <Title>{V.pick.title}</Title>
        <Txt variant="bodyLarge">{V.pick.body}</Txt>
        <Chips
          options={V.pick.chips}
          selected={otherOn ? [...picked, 'Other'] : picked}
          onToggle={(o) => {
            if (o === 'Other') setOtherOn(!otherOn && !full);
            else setPicked(picked.includes(o) ? picked.filter((x) => x !== o) : full ? picked : [...picked, o]);
          }}
        />
        {otherOn ? <Field placeholder={V.pick.otherPlaceholder} value={other} onChangeText={setOther} maxLength={40} /> : null}
      </StepLayout>
    );
  }
  return (
    <StepLayout
      footer={
        phase === 'saved' ? (
          allLow ? (
            <>
              <Button title={V.small.lowButtons.coach} icon="message" variant="secondary" onPress={() => router.push('/coach')} />
              <Button title={V.small.lowButtons.done} onPress={onDone} />
            </>
          ) : (
            <Button title={exercises.supportCircle.message.buttons.done} onPress={onDone} />
          )
        ) : (
          <Button
            title={V.small.button}
            disabled={values.some((v) => row(v).score === null)}
            onPress={() => {
              eActions.saveValues(values.map((v) => ({ value: v, action: row(v).action.trim(), notDrinkingHelps: row(v).score ?? 0 })));
              haptics.success();
              setPhase('saved');
            }}
          />
        )
      }
    >
      {values.map((v) => (
        <Card key={v} style={{ gap: spacing.sm }}>
          <Field label={fill(V.small.rowLabel, { value: v })} value={row(v).action} onChangeText={(t) => setRow(v, { action: t })} maxLength={120} />
          <Slider label={fill(V.small.sliderLabel, { value: v })} ends={V.small.ends} value={row(v).score} onChange={(n) => setRow(v, { score: n })} />
        </Card>
      ))}
      {phase === 'saved' ? <Reply tone={allLow ? 'tint' : 'win'} text={allLow ? V.small.replyLow : V.small.reply} /> : null}
    </StepLayout>
  );
}

/* ---------- O11 My plan if things go wrong ---------- */

export function RelapsePlan({ onDone }: OngoingProps) {
  const R = exercisesE.relapsePlan;
  const s = useApp((x) => x);
  const old = s.relapsePlan;
  const [who, setWho] = useState(old?.who ?? s.plan24?.supportName ?? s.supportPerson?.name ?? '');
  const [two, setTwo] = useState(old?.twoDays ?? '');
  const [signs, setSigns] = useState<string[]>(old?.signs ? old.signs.split(' / ') : []);
  const [saved, setSaved] = useState(false);
  return (
    <StepLayout
      footer={
        saved ? (
          <Button title={exercises.supportCircle.message.buttons.done} onPress={onDone} />
        ) : (
          <Button
            title={R.button}
            disabled={!who.trim()}
            onPress={() => {
              const text = `${who} ${two} ${signs.join(' ')}`;
              if (mentionsSelfHarm(text)) {
                router.replace('/crisis?from=slip');
                return;
              }
              eActions.saveRelapsePlan({ who: who.trim(), twoDays: two.trim(), signs: signs.join(' / ') });
              haptics.success();
              setSaved(true);
            }}
          />
        )
      }
    >
      <Title>{R.title}</Title>
      <Txt variant="bodyLarge">{R.body}</Txt>
      <Field label={R.f1} value={who} onChangeText={setWho} maxLength={60} />
      <Field label={R.f2} value={two} onChangeText={setTwo} maxLength={80} />
      <Chips options={R.f2Chips} selected={two ? [two] : []} onToggle={(o) => setTwo(o)} />
      <Txt variant="label">{R.f3}</Txt>
      <Chips options={R.f3Chips} selected={signs} onToggle={(o) => setSigns(toggle(signs, o))} />
      {saved ? <Reply tone="win" text={R.reply} /> : null}
    </StepLayout>
  );
}
