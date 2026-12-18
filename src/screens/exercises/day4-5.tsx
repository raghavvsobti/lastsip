/**
 * Day 4 "My alcohol-free home" (4.3b to 4.3d) and Day 5 "My if-then plans"
 * (5.3b to 5.3d). Copy: content/exercises_v2.md via src/content/exercises.ts.
 */
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Chips, Choice, Field, Reply } from '@/components/controls';
import { Checklist } from '@/components/exercise-controls';
import { PickerField } from '@/components/picker-field';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { days, exercises } from '@/content';
import { haptics } from '@/lib/haptics';
import { afLast, showsAfCard } from '@/logic/af-drinks';
import { fill } from '@/logic/copy';
import { topThree } from '@/logic/exercises';
import { localDateKey } from '@/logic/time';
import { getState } from '@/store';
import { exercise } from '@/store/actions';
import { spacing } from '@/theme';

import type { StepProps } from '../lesson/types';
import { finish, SkipButton } from './common';

const NEXT = exercises.readiness.importance.button;
const toggle = (l: string[], v: string) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
const PLACE_IDS = ['fridge', 'cupboard', 'shelf', 'bedroom', 'car', 'garage', 'work', 'bag', 'shop', 'other'] as const;

type HomePhase = 'places' | 'today' | 'instead' | 'saved';

/** 4.3b Where is alcohol kept? 4.3c Pick one place to clear today. 4.3d What goes there instead? */
export function AlcoholFreeHome({ step, onNext }: StepProps) {
  const H = exercises.home;
  const [phase, setPhase] = useState<HomePhase>('places');
  const [places, setPlaces] = useState<string[]>([]);
  const [other, setOther] = useState('');
  const [today, setToday] = useState<string | null>(null);
  const [route, setRoute] = useState('');
  const [list, setList] = useState<string[]>([]);
  const skip = <SkipButton stepId={step.id} onNext={onNext} />;
  const otherLabel = H.places.items[9];
  const shop = H.places.items[8];
  const ticked = places.filter((p) => p !== otherLabel).concat(places.includes(otherLabel) && other.trim() ? [other.trim()] : []);

  if (phase === 'places') {
    return (
      <StepLayout
        footer={
          <>
            <Button title={H.places.button} disabled={!ticked.length} onPress={() => setPhase('today')} />
            {skip}
          </>
        }
      >
        <Title>{H.places.title}</Title>
        <Txt variant="bodyLarge">{H.places.body}</Txt>
        <Checklist items={H.places.items} checked={places} onToggle={(o) => setPlaces(toggle(places, o))} />
        {places.includes(otherLabel) ? <Field placeholder={H.places.otherPlaceholder} value={other} onChangeText={setOther} maxLength={60} /> : null}
      </StepLayout>
    );
  }

  if (phase === 'today') {
    return (
      <StepLayout
        footer={
          <>
            <Button title={H.today.button} disabled={!today} onPress={() => setPhase('instead')} />
            {skip}
          </>
        }
      >
        <Title>{H.today.title}</Title>
        <Txt variant="bodyLarge">{H.today.body}</Txt>
        <Txt variant="callout" tone="soft">
          {H.today.helper}
        </Txt>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {ticked.map((p) => (
            <Choice key={p} label={p} selected={today === p} onPress={() => setToday(p)} />
          ))}
        </View>
        {today === shop ? (
          <>
            <Reply text={H.today.replyShop} />
            <Field placeholder={H.today.shopField} accessibilityLabel={H.today.shopField} value={route} onChangeText={setRoute} maxLength={120} />
          </>
        ) : null}
      </StepLayout>
    );
  }

  const I = H.instead;
  return (
    <StepLayout
      footer={
        phase === 'saved' ? (
          <Button title={NEXT} onPress={() => finish(step.id, onNext)} />
        ) : (
          <>
            <Button
              title={I.button}
              onPress={() => {
                exercise.patch({
                  homePlaces: {
                    places: ticked.map((label) => {
                      const i = H.places.items.indexOf(label as (typeof H.places.items)[number]);
                      return { id: i >= 0 ? PLACE_IDS[i] : label, label, cleared: false, clearedAt: null };
                    }),
                    todayPlace: today ?? '',
                    newRoute: today === shop ? route.trim() : '',
                    shoppingList: list,
                  },
                });
                haptics.success();
                setPhase('saved');
                if (showsAfCard(list, getState().afDrinksSeen)) router.push('/af-drinks');
              }}
            />
            {skip}
          </>
        )
      }
    >
      <Title>{I.title}</Title>
      <Txt variant="bodyLarge">{I.body}</Txt>
      <Chips options={afLast(I.chips)} selected={list} onToggle={(o) => setList(toggle(list, o))} />
      <Txt variant="caption" tone="soft">
        {`${I.chips[1]}: ${I.helperAf}`}
      </Txt>
      {phase === 'saved' ? <Reply tone="win" text={I.reply} /> : null}
    </StepLayout>
  );
}

/** Suggested "then" chips first, by trigger (5.3b dev note). */
export function suggestedChips(trigger: string, chips: readonly string[]): string[] {
  const t = trigger.toLowerCase();
  const pick = (...idx: number[]) => idx.map((i) => chips[i]);
  const first = /stress|sad|low/.test(t) ? pick(0, 4) : /work/.test(t) ? pick(7, 3) : /friend/.test(t) ? pick(8, 1) : /bored/.test(t) ? pick(6) : [];
  return [...first, ...chips.filter((c) => !first.includes(c))];
}

type PlanPhase = { kind: 'trigger'; i: number; done?: boolean } | { kind: 'worries' } | { kind: 'events'; saved?: boolean };

/** 5.3b If this, then that (one per top-3 trigger), 5.3c worries with a plan, 5.3d what's coming up. */
export function IfThen({ step, onNext }: StepProps) {
  const P = exercises.plans;
  const s = getState();
  const top = topThree(s.triggerMap);
  const worries = s.worries.slice(0, 3);
  const firstPhase: PlanPhase = top.length ? { kind: 'trigger', i: 0 } : worries.length ? { kind: 'worries' } : { kind: 'events' };
  const [phase, setPhase] = useState<PlanPhase>(firstPhase);
  const noLine = s.noLine ?? days.day5.sayNo.lines[0];
  const [plans, setPlans] = useState<Record<number, { ifText: string; then: string[]; other: string }>>({});
  const [worryText, setWorryText] = useState<string[]>(() =>
    worries.map((w) => {
      const row = P.worries.rows.find((r) => r[0] === w);
      return row ? row[1] : fill(P.worries.rows[8][1], { worry: w.toLowerCase() });
    }),
  );
  const [events, setEvents] = useState<string[]>([]);
  const [dates, setDates] = useState<Record<string, Date>>({});
  const skip = <SkipButton stepId={step.id} onNext={onNext} />;
  const afterTriggers: PlanPhase = worries.length ? { kind: 'worries' } : { kind: 'events' };

  const savePlans = () =>
    exercise.addPlans(
      top.map((t, i) => {
        const p = plans[i];
        const thenChips = (p?.then ?? []).filter((c) => c !== P.trigger.chips[10]);
        return { kind: 'trigger' as const, ifText: p?.ifText ?? '', thenChips, thenText: [...thenChips, ...(p?.other.trim() ? [p.other.trim()] : [])].join(', '), triggerId: t.id };
      }),
      'trigger',
    );

  if (phase.kind === 'trigger') {
    const t = top[phase.i];
    const chips = suggestedChips(t.label, P.trigger.chips.map((c) => fill(c, { 'my no line': noLine })));
    const defaultIf = fill(P.trigger.line1, { trigger: t.label, 'when chips': t.when.join(', '), 'feeling chips': t.feeling.join(', ') }).replace(', , and I feel ...', '...');
    const p = plans[phase.i] ?? { ifText: defaultIf, then: [], other: '' };
    const set = (patch: Partial<typeof p>) => setPlans((x) => ({ ...x, [phase.i]: { ...p, ...patch } }));
    const otherOn = p.then.includes(P.trigger.chips[10]);
    const last = phase.i === top.length - 1;
    return (
      <StepLayout
        key={phase.i}
        footer={
          phase.done ? (
            <Button title={NEXT} onPress={() => setPhase(afterTriggers)} />
          ) : (
            <>
              <Button
                title={P.trigger.button}
                disabled={!p.then.length}
                onPress={() => {
                  set({});
                  haptics.success();
                  if (!last) return setPhase({ kind: 'trigger', i: phase.i + 1 });
                  savePlans();
                  if (top.length === 3) setPhase({ kind: 'trigger', i: phase.i, done: true });
                  else setPhase(afterTriggers);
                }}
              />
              {skip}
            </>
          )
        }
      >
        <Title>{fill(P.trigger.title, { trigger: t.label })}</Title>
        <Txt variant="bodyLarge">{P.trigger.body}</Txt>
        <Field value={p.ifText} onChangeText={(v) => set({ ifText: v })} multiline maxLength={200} accessibilityLabel={t.label} />
        <Txt variant="label">{P.trigger.line2}</Txt>
        <Chips
          options={chips}
          selected={p.then}
          onToggle={(o) => set({ then: p.then.includes(o) ? p.then.filter((x) => x !== o) : [...p.then, o].slice(-2) })}
        />
        {otherOn ? <Field placeholder={P.trigger.otherPlaceholder} value={p.other} onChangeText={(v) => set({ other: v })} maxLength={80} /> : null}
        {phase.done ? <Reply tone="win" text={P.trigger.replyThird} /> : null}
      </StepLayout>
    );
  }

  if (phase.kind === 'worries') {
    return (
      <StepLayout
        footer={
          <>
            <Button
              title={P.worries.button}
              onPress={() => {
                exercise.addPlans(worries.map((w, i) => ({ kind: 'worry' as const, ifText: w, thenChips: [], thenText: worryText[i]?.trim() ?? '', triggerId: null })), 'worry');
                haptics.success();
                setPhase({ kind: 'events' });
              }}
            />
            {skip}
          </>
        }
      >
        <Title>{P.worries.title}</Title>
        <Txt variant="bodyLarge">{P.worries.body}</Txt>
        {worries.map((w, i) => (
          <Field key={w} label={w} value={worryText[i]} onChangeText={(v) => setWorryText((x) => x.map((y, k) => (k === i ? v : y)))} multiline maxLength={200} />
        ))}
      </StepLayout>
    );
  }

  const E = P.events;
  const nothing = E.chips[9];
  const today = new Date();
  return (
    <StepLayout
      footer={
        phase.saved ? (
          <Button title={NEXT} onPress={() => finish(step.id, onNext)} />
        ) : (
          <>
            <Button
              title={E.button}
              onPress={() => {
                const chosen = events.filter((e) => e !== nothing);
                exercise.addEvents(chosen.map((type) => ({ type, date: localDateKey((dates[type] ?? today).getTime()), risk: null, plan: null, outcome: null, helped: '' })));
                haptics.success();
                setPhase({ kind: 'events', saved: true });
              }}
            />
            {skip}
          </>
        )
      }
    >
      <Title>{E.title}</Title>
      <Txt variant="bodyLarge">{E.body}</Txt>
      <Chips
        options={E.chips}
        selected={events}
        onToggle={(o) => setEvents(o === nothing ? (events.includes(nothing) ? [] : [nothing]) : toggle(events.filter((x) => x !== nothing), o))}
      />
      {events
        .filter((e) => e !== nothing)
        .map((e) => (
          <PickerField
            key={e}
            label={`${e}: ${E.dateLabel}`}
            mode="date"
            value={dates[e] ?? null}
            display={dates[e] ? new Intl.DateTimeFormat(undefined, { weekday: 'short', day: 'numeric', month: 'short' }).format(dates[e]) : ''}
            placeholder={E.dateLabel}
            minimumDate={today}
            onChange={(d) => setDates((x) => ({ ...x, [e]: d }))}
          />
        ))}
      {phase.saved ? <Reply tone="win" text={E.reply} /> : null}
    </StepLayout>
  );
}
