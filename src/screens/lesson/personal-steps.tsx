/**
 * Day 0, Day 6 and Day 7 personal screens of version 3 (docs/V3_HANDOFF.md, B and D):
 * 0.2r Your result, 0.6r Your week in numbers, 0.6d Pick your Day 7, 0.6e Two numbers worth
 * knowing, 6.5d Your Day 7, 7.1a Quick check and 7.3b Pour it away.
 * Copy: src/content/personal.ts (word for word from content/full_scripts_v3.md).
 */
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Bullets, Paragraphs } from '@/components/copy-text';
import { Card } from '@/components/card';
import { Choice, Field, Reply, Segmented, Tick } from '@/components/controls';
import { PickerField } from '@/components/picker-field';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { showsUaeLine, UAE_NON_DRINKER_FIGURE } from '@/config/features';
import { personal } from '@/content';
import { auditBand } from '@/logic/audit';
import { fill, stripSources } from '@/logic/copy';
import { addDays, confirmDay7Range, dateStart, day7DateTooEarly, pickDay7Range, suggestedDay7 } from '@/logic/day7';
import { bookReminderAt, bpLevel, formatBp, healthTopLine } from '@/logic/health';
import { normsPercentile } from '@/logic/norms';
import { localDateKey } from '@/logic/time';
import { useNow } from '@/hooks/use-now';
import { haptics } from '@/lib/haptics';
import { getState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { programState } from '@/store/derived';
import { spacing, useColors } from '@/theme';

import { TopLine } from '../safety/common';

import type { StepProps } from './types';

export const dayLabel = (key: string, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(undefined, opts).format(new Date(dateStart(key)));
const weekdayOf = (key: string) => dayLabel(key, { weekday: 'long' });
const dateOf = (key: string) => dayLabel(key, { day: 'numeric', month: 'long' });
const fullDate = (key: string) => dayLabel(key, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const keyOf = (d: Date) => localDateKey(d.getTime());
const dateOfKey = (key: string) => new Date(dateStart(key));
const day7Vars = (key: string) => ({ 'Day 7 weekday': weekdayOf(key), 'Day 7 date': dateOf(key) });

/* ---------------------------------------------------------------- 0.2r */

/** The 0 to 12 bar in three zones, with a marker at the user's score. */
function ScoreBar({ score }: { score: number }) {
  const c = useColors();
  const Z = personal.auditResult.zones;
  // 13 scores (0 to 12): the zones hold 3, 5 and 5 of them.
  const zones = [
    { label: Z[0], flex: 3, bg: c.winSoft, fg: c.onWinSoft },
    { label: Z[1], flex: 5, bg: c.primaryTint, fg: c.onPrimaryTint },
    { label: Z[2], flex: 5, bg: c.sosSoft, fg: c.onSosSoft },
  ];
  const at = ((score + 0.5) / 13) * 100;
  const zoneOf = score <= 2 ? 0 : score <= 7 ? 1 : 2;
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={`${fill(personal.auditResult.title, { 'AUDIT-C score': score })}. ${Z[zoneOf]}`} style={{ gap: spacing.xs }}>
      <View style={{ height: 22, justifyContent: 'center' }}>
        <View style={{ flexDirection: 'row', height: 14, borderRadius: 7, overflow: 'hidden' }}>
          {zones.map((z, i) => (
            <View key={z.label} style={{ flex: z.flex, backgroundColor: z.bg, borderRightWidth: i < 2 ? 2 : 0, borderRightColor: c.background }} />
          ))}
        </View>
        <View style={{ position: 'absolute', left: `${at}%`, marginLeft: -9, width: 18, height: 22, borderRadius: 9, backgroundColor: c.text, borderWidth: 3, borderColor: c.background }} />
      </View>
      <View style={{ flexDirection: 'row' }}>
        {zones.map((z) => (
          <Txt key={z.label} variant="caption" style={{ flex: z.flex, color: c.text, fontWeight: z.label === Z[zoneOf] ? '700' : '400' }}>
            {z.label}
          </Txt>
        ))}
      </View>
    </View>
  );
}

/** 0.2r Your result: the personal AUDIT-C feedback card, three bands. Does not route. */
export function AuditResult({ onNext }: StepProps) {
  const R = personal.auditResult;
  const score = useApp((s) => s.audit?.score);
  const stopped = useApp((s) => Boolean(s.alreadyStopped));
  const uae = currentRegion().code === 'AE' && showsUaeLine();
  if (score === undefined) return <StepLayout footer={<Button title={R.button} onPress={onNext} />}><Title>{R.button}</Title></StepLayout>;
  const band = auditBand(score);
  const vars = { 'AUDIT-C score': score };
  let lines: string[];
  if (band === 'low') lines = [...R.low];
  else if (band === 'high') lines = [...R.high];
  else {
    // The fourth paragraph swaps its first sentence for users who already stopped.
    const [first, rest] = R.medium[4] as readonly [string, string];
    lines = R.medium.map((l) => (typeof l === 'string' ? l : `${stopped ? R.mediumStoppedSwap : first} ${rest}`));
  }
  const bottom = uae ? R.uae.replace(/\[advisor:[^\]]*\]/, UAE_NON_DRINKER_FIGURE) : R.world;
  return (
    <StepLayout footer={<Button title={R.button} onPress={onNext} />}>
      <ScoreBar score={score} />
      <Title>{fill(R.title, vars)}</Title>
      {stopped ? <TopLine text={R.topLineStopped} /> : null}
      <Paragraphs lines={lines.map((l) => fill(l, vars))} />
      <Card tone="tint">
        <Paragraphs lines={[bottom]} variant="callout" />
      </Card>
    </StepLayout>
  );
}

/* ---------------------------------------------------------------- 0.6r */

/** 0.6r Your week in numbers (behind `feature.normsCard`; the step list decides who sees it). */
export function NormsCard({ onNext }: StepProps) {
  const N = personal.normsCard;
  const dpw = useApp((s) => s.numbers?.drinksPerWeek ?? 0);
  const vars = { 'drinks per week': dpw, percentile: normsPercentile(dpw) };
  return (
    <StepLayout footer={<Button title={N.button} onPress={onNext} />}>
      <Title>{N.title}</Title>
      <Paragraphs lines={N.lines.map((l) => fill(l, vars))} />
    </StepLayout>
  );
}

/* ---------------------------------------------------------------- 0.6d */

/**
 * 0.6d Pick your Day 7. In the lesson it shows once, with the suggested date selected. From Profile
 * ("My Day 7", "Move your Day 7?") `standalone` lets the user change the date: tomorrow to 7 days after
 * Day 6 is done (or, before Day 6 is done, 14 days from Day 0).
 */
export function PickDay7({ onNext, standalone }: StepProps & { standalone?: boolean }) {
  const P = personal.pickDay7;
  const now = useNow(60_000);
  const today = localDateKey(now);
  const saved = useApp((s) => s.plan.day7Date);
  const drinkDays = useApp((s) => s.numbers?.drinkDays);
  const day0 = useApp((s) => (s.program.completedAt[0] !== undefined ? localDateKey(s.program.completedAt[0]) : today));
  const day6 = useApp((s) => s.program.completedAt[6]);
  const range = standalone
    ? { earliest: addDays(today, 1), latest: day6 !== undefined ? addDays(localDateKey(day6), 7) : addDays(day0, 14) }
    : pickDay7Range(today);
  const suggested = saved ?? suggestedDay7(today, drinkDays ?? 'varies');
  const [picked, setPicked] = useState(() => (suggested < range.earliest ? range.earliest : suggested > range.latest ? range.latest : suggested));
  const [done, setDone] = useState(false);
  return (
    <StepLayout
      footer={
        done ? (
          <Button title={P.next} onPress={onNext} />
        ) : (
          <Button
            title={P.button}
            onPress={() => {
              actions.setDay7Date(picked);
              haptics.success();
              setDone(true);
            }}
          />
        )
      }
    >
      <Title>{P.title}</Title>
      <Txt variant="bodyLarge">{P.body[0]}</Txt>
      <Txt variant="bodyLarge">{P.body[1]}</Txt>
      <Paragraphs lines={[...P.tips]} numbered />
      <PickerField
        label={P.title}
        helper={fill(P.helper, { 'earliest Day 7 date': `${weekdayOf(range.earliest)}, ${dateOf(range.earliest)}` })}
        mode="date"
        value={dateOfKey(picked)}
        display={fullDate(picked)}
        minimumDate={dateOfKey(range.earliest)}
        maximumDate={dateOfKey(range.latest)}
        onChange={(d) => {
          setDone(false);
          setPicked(keyOf(d));
        }}
        icon="calendar"
      />
      {done ? <Reply tone="win" text={fill(P.reply, day7Vars(picked))} /> : null}
    </StepLayout>
  );
}

/* ---------------------------------------------------------------- 0.6e */

const numberOf = (t: string) => {
  const n = Number(t.replace(',', '.'));
  return t.trim() !== '' && Number.isFinite(n) && n > 0 ? n : null;
};

/** 0.6e Two numbers worth knowing. Also opens from Profile, "My health numbers". */
export function HealthNumbers({ onNext }: StepProps) {
  const H = personal.healthNumbers;
  const saved = getState().health;
  const savedBp = saved?.bp1?.split('/') ?? [];
  const route = useApp((s) => programState(s).route);
  const baby = useApp((s) => programState(s).pregnancy);
  const [top, setTop] = useState(savedBp[0] ?? '');
  const [bottom, setBottom] = useState(savedBp[1] ?? '');
  const [ggt, setGgt] = useState(saved?.ggt1 !== undefined ? String(saved.ggt1) : '');
  const [date, setDate] = useState<string | null>(saved?.date1 ?? null);
  const [reply, setReply] = useState<'saved' | 'remind' | 'skip' | null>(null);
  const topLine = healthTopLine(route, baby);
  const bpOk = numberOf(top) !== null && numberOf(bottom) !== null;
  const ggtNum = numberOf(ggt);
  const canSave = bpOk || ggtNum !== null;
  const bp = bpOk ? formatBp(top, bottom) : undefined;
  const level = reply === 'saved' ? bpLevel(bp) : 'none';
  const emergency = currentRegion().emergency;
  const edit = <T,>(set: (v: T) => void) => (v: T) => {
    setReply(null);
    set(v);
  };
  return (
    <StepLayout
      footer={
        reply ? (
          <Button title={H.next} onPress={onNext} />
        ) : (
          <>
            <Button
              title={H.buttons.save}
              disabled={!canSave}
              onPress={() => {
                actions.saveHealth({ bp1: bp, ggt1: ggtNum ?? undefined, date1: date ?? undefined });
                haptics.success();
                setReply('saved');
              }}
            />
            <Button
              title={H.buttons.remind}
              variant="secondary"
              onPress={() => {
                actions.remindToBook(bookReminderAt(Date.now(), getState().numbers?.wakeTime));
                setReply('remind');
              }}
            />
            <Button title={H.buttons.skip} variant="ghost" onPress={() => setReply('skip')} />
          </>
        )
      }
    >
      <Title>{H.title}</Title>
      {topLine ? <TopLine text={topLine === 'doctor' ? H.topDoctor : H.topPregnant} /> : null}
      <Paragraphs lines={[H.intro]} />
      <Txt variant="bodyLarge">{H.checksIntro}</Txt>
      <View style={{ gap: spacing.sm }}>
        {H.checks.map((k, i) => (
          <View key={k.label} style={{ flexDirection: 'row', gap: spacing.sm }}>
            <Txt variant="bodyLarge">{`${i + 1}.`}</Txt>
            <Txt variant="bodyLarge" style={{ flex: 1 }}>
              <Txt variant="bodyStrong">{k.label}</Txt>
              {` ${k.text}`}
            </Txt>
          </View>
        ))}
      </View>
      <Paragraphs lines={[...H.after]} />
      <Txt variant="label">{H.fields.bp}</Txt>
      <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-end' }}>
        <View style={{ flex: 1 }}>
          <Field placeholder={H.fields.top} accessibilityLabel={`${H.fields.bp}, ${H.fields.top}`} value={top} onChangeText={edit(setTop)} keyboardType="number-pad" maxLength={3} />
        </View>
        <Txt variant="heading" style={{ paddingBottom: 14 }}>{'/'}</Txt>
        <View style={{ flex: 1 }}>
          <Field placeholder={H.fields.bottom} accessibilityLabel={`${H.fields.bp}, ${H.fields.bottom}`} value={bottom} onChangeText={edit(setBottom)} keyboardType="number-pad" maxLength={3} />
        </View>
      </View>
      <Field label={H.fields.ggt} value={ggt} onChangeText={edit(setGgt)} keyboardType="decimal-pad" prefix={H.fields.unit} placeholder="0" />
      <PickerField
        label={H.fields.date}
        mode="date"
        value={date ? dateOfKey(date) : null}
        display={date ? fullDate(date) : ''}
        placeholder=" "
        maximumDate={new Date()}
        onChange={edit((d: Date) => setDate(keyOf(d)))}
        icon="calendar"
      />
      {reply === 'saved' ? <Reply tone="win" text={H.replySaved} /> : null}
      {reply === 'remind' ? <Reply tone="win" text={H.replyRemind} /> : null}
      {reply === 'skip' ? <Reply text={H.replySkip} /> : null}
      {level === 'high' ? <Reply text={stripSources(H.high)} /> : null}
      {level === 'urgent' ? <Reply tone="sos" text={fill(stripSources(H.urgent), { 'local emergency number': emergency })} /> : null}
    </StepLayout>
  );
}

/* ---------------------------------------------------------------- 6.5d */

/** 6.5d Your Day 7: keep the date from 0.6d or pick another (tomorrow to 7 days after Day 6 is done). */
export function ConfirmDay7({ onNext }: StepProps) {
  const C = personal.confirmDay7;
  const now = useNow(60_000);
  const today = localDateKey(now);
  const stored = useApp((s) => s.plan.day7Date) ?? null;
  const range = confirmDay7Range(today, today);
  const [phase, setPhase] = useState<'ask' | 'pick'>(stored ? 'ask' : 'pick');
  const [final, setFinal] = useState<string | null>(null);
  const tooEarly = stored ? day7DateTooEarly(stored, now) : false;
  const set = (key: string) => {
    actions.setDay7Date(key);
    haptics.success();
    setFinal(key);
  };
  if (final) {
    return (
      <StepLayout footer={<Button title={C.next} onPress={onNext} />}>
        <Title>{C.title}</Title>
        <Reply tone="win" text={fill(C.reply, day7Vars(final))} />
      </StepLayout>
    );
  }
  if (phase === 'pick') {
    return (
      <StepLayout>
        <Title>{C.title}</Title>
        <PickerField
          label={C.pickerLabel}
          helper={C.pickerLine}
          mode="date"
          value={dateOfKey(range.earliest)}
          display=""
          placeholder=" "
          minimumDate={dateOfKey(range.earliest)}
          maximumDate={dateOfKey(range.latest)}
          onChange={(d) => set(keyOf(d))}
          icon="calendar"
        />
      </StepLayout>
    );
  }
  return (
    <StepLayout
      footer={
        <>
          <Button title={tooEarly ? C.buttons.tomorrow : fill(C.buttons.keep, { 'Day 7 weekday': weekdayOf(stored!) })} onPress={() => set(tooEarly ? range.earliest : stored!)} />
          <Button title={C.buttons.other} variant="secondary" onPress={() => setPhase('pick')} />
        </>
      }
    >
      <Title>{C.title}</Title>
      <Txt variant="bodyLarge">{fill(C.body, day7Vars(stored!))}</Txt>
      <Bullets items={[...C.bullets]} variant="bodyLarge" />
    </StepLayout>
  );
}

/* ---------------------------------------------------------------- 7.1a */

/** 7.1a Quick check: any event in the next 3 days? Move Day 7 (once), or go on with an event plan. */
export function QuickCheck({ onNext, onExit }: StepProps) {
  const Q = personal.quickCheck;
  const C = personal.confirmDay7;
  const moved = useApp((s) => Boolean(s.plan.day7Moved));
  const day6 = useApp((s) => s.program.completedAt[6]);
  const now = useNow(60_000);
  const today = localDateKey(now);
  const range = confirmDay7Range(today, day6 !== undefined ? localDateKey(day6) : today);
  const [answer, setAnswer] = useState<'no' | 'yes' | null>(null);
  const [phase, setPhase] = useState<'ask' | 'move' | 'moved' | 'plan'>('ask');
  const [newDate, setNewDate] = useState<string | null>(null);
  if (phase === 'move' || phase === 'moved') {
    return (
      <StepLayout
        footer={
          phase === 'moved' && newDate ? (
            <Button
              title={Q.next}
              onPress={() => {
                // Moves Day 7 once at most. Day 7 closes until the new date, so the date is saved on the way out.
                actions.setDay7Date(newDate, true);
                onExit();
              }}
            />
          ) : undefined
        }
      >
        <Title>{C.title}</Title>
        <PickerField
          label={C.pickerLabel}
          helper={C.pickerLine}
          mode="date"
          value={dateOfKey(newDate ?? range.earliest)}
          display={newDate ? fullDate(newDate) : ''}
          placeholder=" "
          minimumDate={dateOfKey(range.earliest)}
          maximumDate={dateOfKey(range.latest)}
          onChange={(d) => {
            haptics.success();
            setNewDate(keyOf(d));
            setPhase('moved');
          }}
          icon="calendar"
        />
        {phase === 'moved' && newDate ? <Reply tone="win" text={fill(C.reply, day7Vars(newDate))} /> : null}
      </StepLayout>
    );
  }
  const yes = answer === 'yes';
  return (
    <StepLayout
      footer={
        phase === 'plan' || answer === 'no' ? (
          <Button title={Q.next} onPress={onNext} />
        ) : yes ? (
          <>
            {moved ? null : <Button title={Q.buttonsYes.move} onPress={() => setPhase('move')} />}
            <Button
              title={Q.buttonsYes.plan}
              variant={moved ? 'primary' : 'secondary'}
              onPress={() => {
                // Sets the flag the first-weekend card and the Event planner card read on Day 8.
                actions.setEventPlanFlag();
                setPhase('plan');
              }}
            />
          </>
        ) : (
          <Button title={Q.next} disabled />
        )
      }
    >
      <Title>{Q.title}</Title>
      <Txt variant="heading">{Q.question}</Txt>
      <Segmented
        options={[
          { id: 'no', label: Q.no },
          { id: 'yes', label: Q.yes },
        ]}
        value={answer}
        onChange={(v) => {
          setAnswer(v);
          setPhase('ask');
        }}
      />
      {answer === 'no' ? <Reply text={Q.replyNo} /> : null}
      {yes ? <Reply text={stripSources(Q.replyYes)} /> : null}
      {phase === 'plan' ? <Reply tone="win" text={Q.replyPlan} /> : null}
    </StepLayout>
  );
}

/* ---------------------------------------------------------------- 7.3b */

type PlaceState = Record<string, string>;
const slug = (s: string) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');

/** 7.3b Pour it away: clear the home, place by place (the no-drink path does the same act in the mind first). */
export function PourAway({ onNext }: StepProps) {
  const P = personal.pourAway;
  const c = useColors();
  const places = useApp((s) => (s.homePlaces?.places ?? []).filter((p) => !p.cleared));
  const noDrink = useApp((s) => s.day7?.noDrink ?? false);
  const doctor = useApp((s) => {
    const p = programState(s);
    return { plan: s.doctorPlan, onPlan: p.route === 'withdrawal' || p.route === 'medicine' || (p.pregnancy ?? 'none').endsWith('_dependent') };
  });
  const time = useApp((s) => s.numbers?.drinkingTime ?? '');
  const now = useNow(60_000);
  const today = localDateKey(now);
  // A doctor's taper keeps a supply until the stop date: nothing to pour yet.
  const taper = doctor.plan.outcome === 'taper' && Boolean(doctor.plan.date) && today <= doctor.plan.date!;
  const [state, setState] = useState<PlaceState>({});
  const [other, setOther] = useState(false);
  const [otherName, setOtherName] = useState('');
  const [none, setNone] = useState(false);
  const [reply, setReply] = useState<'done' | 'later' | null>(null);
  const extra = other && otherName.trim() ? [{ id: `other-${slug(otherName)}`, label: otherName.trim() }] : [];
  const rows = [...places.map((p) => ({ id: p.id, label: p.label })), ...extra];
  const answered = rows.length > 0 && rows.every((r) => state[r.id]);
  const canDone = none || answered;
  const save = (done: boolean) => {
    const cleared = rows.map((r) => ({ id: r.id, label: r.label, cleared: Boolean(state[r.id]) && state[r.id] !== P.options[3] }));
    actions.pourAway(cleared, done, none);
    haptics.success();
    setReply(done ? 'done' : 'later');
  };
  if (taper) {
    return (
      <StepLayout footer={<Button title={P.next} onPress={onNext} />}>
        <Title>{P.title}</Title>
        <TopLine text={fill(P.topTaper, { 'doctorPlan.date': dateOf(doctor.plan.date!) })} />
      </StepLayout>
    );
  }
  return (
    <StepLayout
      footer={
        reply ? (
          <Button title={P.next} onPress={onNext} />
        ) : (
          <>
            <Button title={P.buttons.done} disabled={!canDone} onPress={() => save(true)} />
            <Button title={P.buttons.later} variant="secondary" onPress={() => save(false)} />
          </>
        )
      }
    >
      <Title>{P.title}</Title>
      {doctor.onPlan ? <TopLine text={P.topDoctor} /> : null}
      {noDrink ? <Paragraphs lines={[P.bodyNoDrink]} /> : <Paragraphs lines={[...P.bodyDrink]} />}
      <Txt variant="label">{P.checklistLabel}</Txt>
      <View style={{ gap: spacing.md }}>
        {rows.map((r) => (
          <View key={r.id} style={{ gap: spacing.xs }}>
            <Txt variant="bodyStrong">{r.label}</Txt>
            <View accessibilityRole="radiogroup" style={{ gap: spacing.xs }}>
              {P.options.map((o) => (
                <Choice key={o} label={o} selected={state[r.id] === o} onPress={() => { setReply(null); setState((p) => ({ ...p, [r.id]: o })); }} />
              ))}
            </View>
            {state[r.id] === P.options[3] ? <Reply text={P.replyNotMine} /> : null}
          </View>
        ))}
        <Tick label={P.another} checked={other} onChange={(v) => { setOther(v); if (!v) setOtherName(''); }} />
        {other ? <Field label={P.anotherField} value={otherName} onChangeText={setOtherName} maxLength={60} /> : null}
      </View>
      <Tick label={P.tick} checked={none} onChange={(v) => { setReply(null); setNone(v); }} />
      {none ? (
        <Txt variant="callout" style={{ color: c.textSoft }}>
          {P.tickLine}
        </Txt>
      ) : null}
      {reply === 'done' ? <Reply tone="win" text={P.replyDone} /> : null}
      {reply === 'later' ? <Reply text={fill(P.replyLater, { 'usual drinking time': time })} /> : null}
    </StepLayout>
  );
}

