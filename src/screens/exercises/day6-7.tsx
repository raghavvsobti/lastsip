/**
 * Day 6 "My first free evening" (6.3b to 6.3d), Day 7 "Your words from Day 0"
 * (7.2b), "Your next 24 hours" (7.7b) and the doctor card. Copy: content/exercises_v2.md.
 */
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Bullets } from '@/components/copy-text';
import { Chips, Field, Reply, Slider, Tick } from '@/components/controls';
import { Checklist, VoiceGuide } from '@/components/exercise-controls';
import { Icon } from '@/components/icon';
import { Sheet } from '@/components/sheet';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { exercises } from '@/content';
import { haptics } from '@/lib/haptics';
import { fill } from '@/logic/copy';
import { eveningSlots, myPlanFromEvening, topThree } from '@/logic/exercises';
import { getState, useApp } from '@/store';
import { exercise } from '@/store/actions';
import { spacing, useColors, useTypography } from '@/theme';

import type { StepProps } from '../lesson/types';
import { finish, SectionLabel, SkipButton, usePregnancy } from './common';

const NEXT = exercises.readiness.importance.button;
const E = exercises.evening;

type Slot = { time: string; activity: string; isWave: boolean };

/** Starting slots with the dev-note suggestions: the Day 5 plan or a meal at the wave slot, bed in the last. */
export function startingSlots(s: ReturnType<typeof getState>): Slot[] {
  if (s.evening?.slots.length) return s.evening.slots;
  const base = eveningSlots(s.numbers?.drinkingTime, s.numbers?.bedTime);
  const trigger1 = topThree(s.triggerMap)[0];
  const plan1 = trigger1 && s.plans.find((p) => p.kind === 'trigger' && p.triggerId === trigger1.id)?.thenText;
  return base.map((slot, i) => ({
    ...slot,
    activity: slot.isWave ? plan1 || E.planner.chips[0] : i === base.length - 1 ? E.planner.chips[9] : '',
  }));
}

function SlotRow({ slot, onPress }: { slot: Slot; onPress: () => void }) {
  const { radius } = useTypography();
  const c = useColors();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${slot.time}. ${slot.activity}`}
      style={({ pressed }) => ({
        minHeight: 64,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        padding: spacing.md,
        borderRadius: radius.md,
        borderWidth: 1.5,
        borderColor: slot.isWave ? c.primary : c.border,
        backgroundColor: pressed ? c.surfaceSunk : slot.isWave ? c.primaryTint : c.surface,
      })}
    >
      <Txt variant="bodyStrong" style={{ width: 56, fontVariant: ['tabular-nums'], color: slot.isWave ? c.onPrimaryTint : c.text }}>
        {slot.time}
      </Txt>
      {slot.isWave ? <Icon name="wind" size={18} color={c.onPrimaryTint} /> : null}
      <Txt variant="body" style={{ flex: 1, color: slot.isWave ? c.onPrimaryTint : slot.activity ? c.text : c.textMuted }}>
        {slot.activity}
      </Txt>
      <Icon name="chevronRight" size={18} color={c.textMuted} />
    </Pressable>
  );
}

/** The hour-by-hour planner, also used from Tools ("My evening plan"). */
export function EveningPlanner({ slots, onChange }: { slots: Slot[]; onChange: (s: Slot[]) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  const [other, setOther] = useState('');
  const P = E.planner;
  const otherChip = P.chips[11];
  const current = open === null ? null : slots[open];
  const known = current && (P.chips as readonly string[]).includes(current.activity);
  const set = (activity: string) => onChange(slots.map((x, i) => (i === open ? { ...x, activity } : x)));
  return (
    <View style={{ gap: spacing.sm }}>
      {slots.map((slot, i) => (
        <View key={slot.time} style={{ gap: spacing.xs }}>
          {slot.isWave ? (
            <Txt variant="callout" tone="primary">
              {P.waveLine}
            </Txt>
          ) : null}
          <SlotRow
            slot={slot}
            onPress={() => {
              setOther(slot.activity && !(P.chips as readonly string[]).includes(slot.activity) ? slot.activity : '');
              setOpen(i);
            }}
          />
        </View>
      ))}
      <Sheet visible={open !== null} onClose={() => setOpen(null)} title={current?.time ?? ''}>
        <Chips
          options={P.chips}
          selected={current ? (known ? [current.activity] : current.activity ? [otherChip] : []) : []}
          onToggle={(o) => {
            if (o === otherChip) return set(other || ' ');
            set(o);
            setOpen(null);
          }}
        />
        {current && !known && current.activity ? (
          <>
            <Field placeholder={P.otherPlaceholder} value={other} onChangeText={(v) => { setOther(v); set(v); }} maxLength={60} autoFocus />
            <Button title={exercises.supportCircle.message.buttons.done} onPress={() => { set(other.trim()); setOpen(null); }} />
          </>
        ) : null}
      </Sheet>
    </View>
  );
}

type EveningPhase = 'planner' | 'windDown' | 'windSaved' | 'testIntro' | 'testRun' | 'testRate' | 'testDone';

/** 6.3b Your first free evening, 6.3c Your wind-down, 6.3d A quick test run. */
export function FirstEvening({ step, onNext }: StepProps) {
  const s = getState();
  const [phase, setPhase] = useState<EveningPhase>('planner');
  const [slots, setSlots] = useState<Slot[]>(() => startingSlots(s));
  const [wind, setWind] = useState<string[]>(s.evening?.windDown ?? []);
  const [peak, setPeak] = useState<number | null>(null);
  const [after, setAfter] = useState<number | null>(null);
  const skip = <SkipButton stepId={step.id} onNext={onNext} />;
  const T = E.testRun;

  if (phase === 'planner') {
    return (
      <StepLayout
        footer={
          <>
            <Button title={E.planner.button} onPress={() => setPhase('windDown')} />
            {skip}
          </>
        }
      >
        <Title>{E.planner.title}</Title>
        <Txt variant="bodyLarge">{E.planner.body}</Txt>
        <EveningPlanner slots={slots} onChange={setSlots} />
      </StepLayout>
    );
  }

  if (phase === 'windDown' || phase === 'windSaved') {
    const W = E.windDown;
    return (
      <StepLayout
        footer={
          phase === 'windSaved' ? (
            <Button title={NEXT} onPress={() => setPhase('testIntro')} />
          ) : (
            <>
              <Button
                title={W.button}
                onPress={() => {
                  const clean = slots.map((x) => ({ ...x, activity: x.activity.trim() }));
                  exercise.patch((st) => ({ evening: { setUp: [], ...st.evening, slots: clean, windDown: wind }, eveningPlan: myPlanFromEvening({ slots: clean }) ?? st.eveningPlan }));
                  haptics.success();
                  setPhase('windSaved');
                }}
              />
              {skip}
            </>
          )
        }
      >
        <Title>{W.title}</Title>
        <Txt variant="bodyLarge">{W.body}</Txt>
        <Checklist items={W.items} checked={wind} onToggle={(o) => setWind((l) => (l.includes(o) ? l.filter((x) => x !== o) : [...l, o]))} />
        {phase === 'windSaved' ? <Reply tone="win" text={W.reply} /> : null}
      </StepLayout>
    );
  }

  if (phase === 'testIntro') {
    return (
      <StepLayout
        footer={
          <>
            <Button title={T.button} icon="play" onPress={() => setPhase('testRun')} />
            {skip}
          </>
        }
      >
        <Title>{T.title}</Title>
        <Txt variant="bodyLarge">{T.body}</Txt>
      </StepLayout>
    );
  }

  if (phase === 'testRun') {
    return (
      <StepLayout>
        <Title>{T.title}</Title>
        <VoiceGuide lines={T.voice} onScreen={T.onScreen} onDone={() => setPhase('testRate')} />
      </StepLayout>
    );
  }

  return (
    <StepLayout
      footer={
        phase === 'testDone' ? (
          <Button title={NEXT} onPress={() => finish(step.id, onNext)} />
        ) : (
          <Button
            title={exercises.diary.d4.save}
            disabled={peak === null || after === null}
            onPress={() => {
              exercise.patch((st) => ({ evening: { slots: [], windDown: [], setUp: [], ...st.evening, testRun: { peak: peak!, after: after! } } }));
              haptics.success();
              setPhase('testDone');
            }}
          />
        )
      }
    >
      <Title>{T.title}</Title>
      <Slider label={T.peak} ends={T.ends} value={peak} onChange={setPeak} />
      <Slider label={T.now} ends={T.ends} value={after} onChange={setAfter} />
      {phase === 'testDone' ? <Reply tone="win" text={T.reply} /> : null}
    </StepLayout>
  );
}

/** 7.2b Your words from Day 0 (hidden when both fields are empty; see activeSteps). */
export function Day0Words({ onNext }: StepProps) {
  const W = exercises.day7Words;
  const reason = useApp((s) => s.readiness.importanceReason);
  const gain = useApp((s) => s.gains?.top);
  return (
    <StepLayout center footer={<Button title={W.button} onPress={onNext} />}>
      {reason ? (
        <>
          <Txt variant="bodyLarge">{W.intro}</Txt>
          <Txt variant="display">{fill(W.quote, { 'importance reason': reason })}</Txt>
        </>
      ) : null}
      {gain ? <Txt variant="title">{fill(W.gainLine, { 'top gain': gain })}</Txt> : null}
    </StepLayout>
  );
}

/** 7.7b Your next 24 hours. */
export function Plan24({ step, onNext }: StepProps) {
  const P = exercises.plan24;
  const c = useColors();
  const s = useApp((x) => x);
  const { doctorRoute } = usePregnancy();
  const [name, setName] = useState(s.plan24?.supportName ?? s.supportPerson?.name ?? '');
  const [toSos, setToSos] = useState(s.plan24?.addSupportToSos ?? false);
  const uncleared = (s.homePlaces?.places ?? []).filter((p) => !p.cleared);
  const [cleared, setCleared] = useState<string[]>([]);
  const [body, setBody] = useState<string[]>([]);
  const [morning, setMorning] = useState(s.plan24?.morningThing ?? '');
  const [knows, setKnows] = useState(false);
  const [saved, setSaved] = useState(false);
  const BODY_IDS = ['meal', 'water', 'breakfast_food', 'usual_bed'];
  const activity = myPlanFromEvening(s.evening) ?? s.eveningPlan;
  const toggle = (l: string[], v: string) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
  const supportName = name.trim() || exercises.supportCircle.fallbackName;
  return (
    <StepLayout
      footer={
        saved ? (
          <Button title={NEXT} onPress={() => finish(step.id, onNext)} />
        ) : (
          <>
            <Button
              title={P.button}
              onPress={() => {
                const ids = uncleared.filter((p) => cleared.includes(p.label)).map((p) => p.id);
                const today = new Date().toISOString().slice(0, 10);
                exercise.patch((st) => ({
                  plan24: { supportName: name.trim(), addSupportToSos: toSos && Boolean(name.trim()), cleared: [...new Set([...(st.plan24?.cleared ?? []), ...ids])], body: body.map((b) => BODY_IDS[P.body4.indexOf(b as (typeof P.body4)[number])]), morningThing: morning.trim(), knowsUnwellButton: knows, savedAt: Date.now() },
                  homePlaces: st.homePlaces && { ...st.homePlaces, places: st.homePlaces.places.map((p) => (ids.includes(p.id) ? { ...p, cleared: true, clearedAt: today } : p)) },
                }));
                haptics.success();
                setSaved(true);
              }}
            />
            <SkipButton stepId={step.id} onNext={onNext} />
          </>
        )
      }
    >
      <Title>{P.title}</Title>
      <Txt variant="bodyLarge">{P.body}</Txt>
      <SectionLabel>{P.contactLabel}</SectionLabel>
      <Field value={name} onChangeText={setName} maxLength={40} accessibilityLabel={P.contactLabel} autoComplete="off" />
      <Tick label={fill(P.addToSos, { 'support name': supportName })} checked={toSos} onChange={setToSos} />
      {s.contact ? (
        <Txt variant="body">{fill(P.emergency, { 'contact name': s.contact.name })}</Txt>
      ) : (
        <Button title={P.addEmergency} icon="phone" variant="secondary" onPress={() => router.push('/contact')} />
      )}
      {uncleared.length ? (
        <>
          <SectionLabel>{P.clearLabel}</SectionLabel>
          <Checklist items={uncleared.map((p) => p.label)} checked={cleared} onToggle={(o) => setCleared(toggle(cleared, o))} />
          <Txt variant="callout" tone="soft">
            {P.clearLine}
          </Txt>
        </>
      ) : null}
      <SectionLabel>{P.bodyLabel}</SectionLabel>
      <Checklist items={P.body4} checked={body} onToggle={(o) => setBody(toggle(body, o))} />
      {activity && s.numbers?.drinkingTime ? (
        <>
          <SectionLabel>{P.hardHourLabel}</SectionLabel>
          <Txt variant="bodyStrong">{fill(P.hardHourLine, { 'usual drinking time': s.numbers.drinkingTime, 'activity from the Day 6 plan': activity })}</Txt>
        </>
      ) : null}
      <SectionLabel>{P.morningLabel}</SectionLabel>
      <Field label={P.morningField} placeholder={P.morningPlaceholder} value={morning} onChangeText={setMorning} maxLength={120} />
      <SectionLabel>{P.unwellLabel}</SectionLabel>
      <Card tone="sos">
        <Txt variant="bodyStrong" style={{ color: c.onSosSoft }}>
          {fill(P.unwellLine, { 'local emergency number': currentRegion().emergency })}
        </Txt>
      </Card>
      <Tick label={P.knowsButton} checked={knows} onChange={setKnows} />
      {doctorRoute ? (
        <Card tone="win">
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {P.extra04b}
          </Txt>
        </Card>
      ) : null}
      {saved ? <Reply tone="win" text={P.reply} /> : null}
    </StepLayout>
  );
}

export type DoctorTop = 'profile' | 'day7' | 'sleep' | 'enjoy' | 'lookBack' | 'worry';

const topLine = (top: DoctorTop) =>
  ({
    profile: exercises.doctorCard.topProfile,
    day7: exercises.doctorCard.topDay7,
    sleep: exercises.sleepReset.result.replyNotUp,
    enjoy: exercises.goodThings.doctorLine,
    lookBack: exercises.lookBack.doctorLine,
    worry: exercises.beliefTest.worries.doctorLine,
  })[top];

/** "When to see a doctor or psychiatrist" (2 cards). Shown on Day 7, in Profile and from the ongoing rules. */
export function DoctorCard({ top, onDone }: { top: DoctorTop; onDone: () => void }) {
  const D = exercises.doctorCard;
  const c = useColors();
  const [page, setPage] = useState(0);
  const [saved, setSaved] = useState(false);
  const medicineQ = useApp((s) => Boolean(s.doctorCard.medicineQuestion));
  const dots = (
    <View style={{ flexDirection: 'row', gap: 6 }} accessible accessibilityRole="progressbar" accessibilityValue={{ min: 1, now: page + 1, max: 2 }}>
      {[0, 1].map((i) => (
        <View key={i} style={{ width: i === page ? 20 : 8, height: 8, borderRadius: 4, backgroundColor: i === page ? c.primary : c.surfaceSunk }} />
      ))}
    </View>
  );
  if (page === 0) {
    return (
      <StepLayout key="card1" footer={<Button title={NEXT} onPress={() => setPage(1)} />}>
        {dots}
        <Txt variant="callout" tone="soft">
          {topLine(top)}
        </Txt>
        <Title>{D.card1.title}</Title>
        <Txt variant="bodyLarge">{D.card1.intro}</Txt>
        <Bullets items={D.card1.items} />
        <Card tone="sos" style={{ gap: spacing.sm }}>
          <Txt variant="bodyStrong" style={{ color: c.onSosSoft }}>
            {D.card1.red}
          </Txt>
          <Button title={D.card1.redButton} variant="sos" icon="phone" onPress={() => router.push('/crisis')} />
        </Card>
      </StepLayout>
    );
  }
  return (
    <StepLayout
      key="card2"
      footer={
        <>
          <Button title={D.card2.clinic} variant="secondary" onPress={() => router.push('/clinics')} />
          <Button
            title={D.card2.save}
            icon={saved ? 'check' : undefined}
            variant="secondary"
            onPress={() => {
              exercise.doctorCard({ listSaved: true });
              haptics.success();
              setSaved(true);
            }}
          />
          <Button title={D.card2.gotIt} onPress={onDone} />
        </>
      }
    >
      {dots}
      <Title>{D.card2.title}</Title>
      <Txt variant="bodyLarge">{D.card2.intro}</Txt>
      <Bullets items={medicineQ ? [...D.card2.items, D.card2.medicineQuestion] : D.card2.items} variant="bodyLarge" />
      {saved ? <Reply tone="win" text={D.card2.replySaved} /> : null}
    </StepLayout>
  );
}

/** The doctor card on Day 7, after 7.7b, with the Day 7 top line. */
export function DoctorCardStep({ onNext }: StepProps) {
  return (
    <DoctorCard
      top="day7"
      onDone={() => {
        exercise.doctorCard({ seenDay7: true });
        onNext();
      }}
    />
  );
}
