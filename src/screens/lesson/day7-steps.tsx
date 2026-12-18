import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, TextInput, useWindowDimensions, View } from 'react-native';

import { CelebrationMoment } from '@/components/celebration';
import { Bullets, Paragraphs, SourceLinks } from '@/components/copy-text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Field, Reply, Segmented } from '@/components/controls';
import { StepLayout } from '@/components/step-layout';
import { ShareCard } from '@/components/share-card';
import { SignaturePad } from '@/components/signature-pad';
import { Title, Txt } from '@/components/text';
import { day0, days, personal } from '@/content';
import { featureOn } from '@/config/features';
import { dateStart } from '@/logic/day7';
import { defaultPromiseLines, PROMISE_MAX, resolvePromise, SLIP_LINE } from '@/logic/promise';
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { practiceSentence } from '@/logic/identity';
import { setState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { derive, programState } from '@/store/derived';
import { day7ForcedNoDrink } from '@/logic/program';
import { lowRiskLead } from '@/logic/safety';
import { DangerList } from '../safety/common';
import { useNow } from '@/hooks/use-now';
import { currentRegion } from '@/config/countries';
import { Art } from '@/illustrations';
import { haptics } from '@/lib/haptics';
import { spacing, useColors, useTypography } from '@/theme';

import { QuestionCount } from './day0-steps';
import { TaskCard } from '../exercises/common';

import type { StepProps } from './types';

const setNoDrink = (noDrink: boolean) => setState({ day7: { noDrink } });

type Phase =
  | { kind: 'doctorChoice' }
  | { kind: 'question'; q: 1 | 2 | 3; answer?: boolean; goOn?: boolean }
  | { kind: 'finished' };

/** 7.0 Before you start: three safety checks (plus the doctor-route choice first). */
export function BeforeStart({ onNext, onExit }: StepProps) {
  const b = days.day7.beforeStart;
  const c = useColors();
  const p = useApp(programState);
  const { pregnancy = 'none' } = p;
  const redo = useApp((s) => Boolean(s.slipRedo));
  const onDoctorPlan = p.doctorPlan?.outcome !== undefined && (p.route === 'withdrawal' || p.route === 'medicine' || pregnancy.endsWith('_dependent'));
  // Version 3: the no-drink Day 7 is forced for baby flags, `already_stopped`, `medicine`, the
  // liver flag, 0.4b-plan options 1 to 3 and a slip redo (logic/day7.ts). Baby flags and
  // `already_stopped` see question 2 only; a redo has no planned drink, so it skips 2 and 3.
  const forcedNoDrink = day7ForcedNoDrink(p);
  const questions: (1 | 2 | 3)[] = pregnancy !== 'none' || p.alreadyStopped ? [2] : redo ? [1] : [1, 2, 3];
  const first = questions[0];
  const choosesDrink = !forcedNoDrink;
  const [phase, setPhase] = useState<Phase>(choosesDrink ? { kind: 'doctorChoice' } : { kind: 'question', q: first });
  // A fresh start of Day 7 begins with the drink version unless it is forced off; answers below can switch it off.
  useEffect(() => setNoDrink(forcedNoDrink), [forcedNoDrink]);

  const header = (
    <>
      <Title>{b.title}</Title>
      {onDoctorPlan ? (
        <Card tone="win">
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {b.doctorLine}
          </Txt>
        </Card>
      ) : null}
      <Txt variant="callout" tone="soft">
        {b.intro}
      </Txt>
    </>
  );

  if (phase.kind === 'doctorChoice') {
    return (
      <StepLayout
        footer={
          <>
            <Button title={b.doctorChoice.withoutDrink} onPress={() => { setNoDrink(true); setPhase({ kind: 'question', q: first }); }} />
            <Button title={b.doctorChoice.withDrink} variant="secondary" onPress={() => { setNoDrink(false); setPhase({ kind: 'question', q: first }); }} />
          </>
        }
      >
        {header}
        <Txt variant="callout">{b.sedativeLine}</Txt>
      </StepLayout>
    );
  }

  if (phase.kind === 'finished') {
    return (
      <StepLayout footer={<Button title={b.button} onPress={onNext} />}>
        {header}
        <Reply text={b.q3.replyNo} />
      </StepLayout>
    );
  }

  const q = b[`q${phase.q}` as const];
  const answer = phase.answer;
  const nextQ = questions[questions.indexOf(phase.q) + 1];
  const lastQ = nextQ === undefined;
  const next = () => (lastQ ? onNext() : setPhase({ kind: 'question', q: nextQ }));
  const answerWith = (yes: boolean) => {
    // Medicine from a doctor to stop drinking: no drink today (no-drink 7.1 and 7.3).
    if (phase.q === 2 && yes) setNoDrink(true);
    actions.setDay7Answer(`q${phase.q}`, yes);
    setPhase({ ...phase, answer: yes, goOn: false });
  };

  const footer =
    answer === false ? (
      <Button title={b.button} onPress={next} />
    ) : answer === true && phase.q === 1 ? (
      phase.goOn ? (
        <Button title={b.button} onPress={next} />
      ) : (
        <>
          <Button title={b.q1.buttonsYes.goOn} onPress={() => setPhase({ ...phase, goOn: true })} />
          <Button title={b.q1.buttonsYes.doctor} variant="secondary" onPress={() => router.push('/clinics')} />
        </>
      )
    ) : answer === true && phase.q === 2 ? (
      <Button title={b.button} onPress={next} />
    ) : answer === true && phase.q === 3 ? (
      <>
        <Button title={b.q3.buttonsYes.home} onPress={() => setPhase({ kind: 'finished' })} />
        <Button title={b.q3.buttonsYes.later} variant="secondary" onPress={onExit} />
      </>
    ) : (
      <Button title={b.button} disabled />
    );

  return (
    <StepLayout key={phase.q} footer={footer}>
      {phase.q === first ? header : <Title>{b.title}</Title>}
      <QuestionCount n={questions.indexOf(phase.q) + 1} of={questions.length} />
      <Txt variant="heading">{q.text}</Txt>
      <Segmented
        options={[
          { id: 'yes', label: b.yes },
          { id: 'no', label: b.no },
        ]}
        value={answer === undefined ? null : answer ? 'yes' : 'no'}
        onChange={(v) => answerWith(v === 'yes')}
      />
      {answer === false ? <Reply text={q.replyNo} /> : null}
      {answer === true && phase.q === 1 ? (
        <>
          <Reply text={b.q1.replyYes} />
          {phase.goOn ? <Reply text={b.q1.replyGoOn} tone="win" /> : null}
        </>
      ) : null}
      {answer === true && phase.q === 2 ? (
        <>
          <Reply text={stripSources(b.q2.replyYes)} tone="sos" />
          <SourceLinks tags={sourcesOf(b.q2.replyYes)} />
        </>
      ) : null}
      {answer === true && phase.q === 3 ? <Reply text={b.q3.replyYes} /> : null}
    </StepLayout>
  );
}

/** 7.1 Get ready (or the no-drink version). */
export function GetReady({ onNext }: StepProps) {
  const g = days.day7.getReady;
  const noDrink = useApp((s) => s.day7?.noDrink ?? false);
  const doctorExtra = useDoctorExtra();
  if (noDrink) {
    return (
      <StepLayout illustration="lastSipNoDrink" footer={<Button title={g.buttons.ready} onPress={onNext} />}>
        <Title>{g.title}</Title>
        <Paragraphs lines={doctorExtra ? g.noDrinkBody.map((l, i) => (i === 2 ? g.noDrinkDoctorLine : l)) : g.noDrinkBody} />
      </StepLayout>
    );
  }
  return (
    <StepLayout
      illustration="getReady"
      footer={
        <>
          <Button title={g.buttons.ready} onPress={onNext} />
          <Button
            title={g.buttons.noDrink}
            variant="secondary"
            onPress={() => {
              setNoDrink(true);
              onNext();
            }}
          />
        </>
      }
    >
      <Title>{g.title}</Title>
      <Paragraphs lines={g.body} />
      <Card style={{ gap: spacing.sm }}>
        <Txt variant="heading">{g.needIntro}</Txt>
        <Bullets items={g.need} variant="body" />
      </Card>
      <Txt variant="callout" tone="soft">
        {g.noDrinkHint}
      </Txt>
    </StepLayout>
  );
}

/** 7.2 Your reasons, one per screen, large text, tap to go on. */
export function Reasons({ onNext }: StepProps) {
  const { radius } = useTypography();
  const r = days.day7.reasons;
  const reasons = useApp((s) => s.reasons.filter(Boolean));
  const screens = [r.lead, ...reasons, r.last];
  const [i, setI] = useState(0);
  const last = i === screens.length - 1;
  const c = useColors();
  const isReason = i > 0 && !last;
  return (
    <StepLayout key={i} footer={last ? <Button title={r.button} onPress={onNext} /> : <Button title={day0.auditC.button} variant="secondary" onPress={() => setI(i + 1)} />}>
      <Txt variant="label" tone="soft">
        {r.title}
      </Txt>
      <Pressable
        onPress={() => !last && setI(i + 1)}
        disabled={last}
        accessibilityRole={last ? 'text' : 'button'}
        accessibilityLabel={screens[i]}
        style={{ minHeight: 360, borderRadius: radius.xl, overflow: 'hidden', backgroundColor: c.hero, justifyContent: 'flex-end' }}
      >
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0 }}>
          <Art name="safe" />
        </View>
        <View style={{ padding: spacing.lg, gap: spacing.sm, backgroundColor: c.hero }}>
          {isReason ? (
            <Txt variant="label" style={{ color: c.onHero }}>{`${i} / ${reasons.length}`}</Txt>
          ) : null}
          <Txt variant={isReason ? 'display' : 'heading'} tone="onHero">
            {screens[i]}
          </Txt>
        </View>
      </Pressable>
    </StepLayout>
  );
}

/** One editable line of the promise (max 120 characters, grows with the text). */
function PromiseLine({ value, onChange, onBlur, label }: { value: string; onChange: (v: string) => void; onBlur?: () => void; label: string }) {
  const { radius, type } = useTypography();
  const c = useColors();
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ borderRadius: radius.md, borderCurve: 'continuous', borderWidth: focused ? 2 : 1.5, borderColor: focused ? c.primary : c.border, backgroundColor: c.surface, paddingHorizontal: spacing.md }}>
      <TextInput
        value={value}
        onChangeText={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => {
          setFocused(false);
          onBlur?.();
        }}
        multiline
        maxLength={PROMISE_MAX}
        accessibilityLabel={label}
        placeholderTextColor={c.textMuted}
        selectionColor={process.env.EXPO_OS === 'android' ? c.primaryTint : c.primary}
        cursorColor={c.primary}
        style={[type.body, { color: c.text, minHeight: 56, paddingVertical: spacing.sm, textAlignVertical: 'top', outlineStyle: 'none' } as object]}
      />
    </View>
  );
}

/**
 * 7.4 My promise: five pre-filled lines, each editable (120 characters), read out loud and signed with a finger.
 * Signing starts the counter and saves the lines and the slip line (`promise.slipPlan`). With
 * `feature.thirtyDayPromise` the link "I'm not sure about forever" opens 7.4a.
 */
export function PromiseStep({ onNext }: StepProps) {
  const p = days.day7.promise;
  const X = personal.promiseExtras;
  const T = personal.thirtyDay;
  const c = useColors();
  const { width, fontScale } = useWindowDimensions();
  const stack = width < 370 || fontScale > 1.3;
  const [own, setOwn] = useState('');
  const [sig, setSig] = useState('');
  const [padKey, setPadKey] = useState(0);
  const [phase, setPhase] = useState<'promise' | 'thirty'>('promise');
  const [length, setLength] = useState<'forever' | '30'>('forever');
  const [slipRestored, setSlipRestored] = useState(false);
  const promise = useApp((s) => s.promise);
  const identity = useApp((s) => s.identity);
  const doctorExtra = useDoctorExtra();
  const v = useApp((s) => ({
    reason: s.reasons[0],
    time: s.numbers?.drinkingTime,
    plan: s.eveningPlan?.trim(),
    support: s.supportPerson?.name?.trim() || s.plan24?.supportName?.trim(),
    top: s.gains?.top?.trim(),
  }));
  const F = p.fallbacks;
  const defaults = useMemo(() => defaultPromiseLines(p.text, F, v, fill), [p.text, F, v]);
  const [lines, setLines] = useState<string[]>(() => defaults);
  const thirtyOn = featureOn('thirtyDayPromise');
  const signedAt = promise?.signedAt && Number.isFinite(new Date(promise.signedAt).getTime()) ? promise.signedAt : undefined;
  const fmt = (ts: number, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(undefined, opts).format(ts);
  const edit = (i: number, text: string) => {
    if (i === SLIP_LINE) setSlipRestored(false);
    setLines((prev) => prev.map((l, k) => (k === i ? text : l)));
  };

  if (phase === 'thirty' && !signedAt) {
    return (
      <StepLayout
        footer={
          <>
            <Button
              title={T.buttons.make}
              onPress={() => {
                setLength('30');
                setLines((prev) => prev.map((l, i) => (i === 0 ? T.firstLine : l)));
                setPhase('promise');
              }}
            />
            <Button title={T.buttons.back} variant="secondary" onPress={() => setPhase('promise')} />
          </>
        }
      >
        <Title>{T.title}</Title>
        <Paragraphs lines={[...T.body.slice(0, 3), featureOn('deVisserSecondSentence') ? `${T.body[3]} ${T.deVisser}` : T.body[3]]} />
      </StepLayout>
    );
  }

  const shown = signedAt ? (promise?.lines ?? defaults).filter(Boolean) : [];
  const practice = practiceSentence(days.tryWords.practice, identity);
  const reply = signedAt
    ? promise?.length === '30'
      ? fill(T.reply, { date: fmt(signedAt, { dateStyle: 'long' }), time: fmt(signedAt, { timeStyle: 'short' }), 'Day 30 date': promise.day30Date ? new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(new Date(dateStart(promise.day30Date))) : '' })
      : [fill(p.reply, { date: fmt(signedAt, { dateStyle: 'long' }), time: fmt(signedAt, { timeStyle: 'short' }) }), practice].filter(Boolean).join(' ')
    : null;
  return (
    <StepLayout
      footer={
        signedAt ? (
          <Button title={day0.auditC.button} onPress={onNext} />
        ) : (
          <>
            <View style={{ flexDirection: stack ? 'column' : 'row', gap: spacing.sm }}>
              <Button
                title={p.buttons.clear}
                variant="secondary"
                style={stack ? undefined : { flex: 1 }}
                onPress={() => {
                  setSig('');
                  setPadKey((k) => k + 1);
                }}
              />
              <Button
                title={p.buttons.sign}
                style={stack ? undefined : { flex: 2 }}
                disabled={sig.length < 12}
                onPress={() => {
                  const res = resolvePromise(lines, defaults);
                  actions.signPromise(own, sig, { lines: res.lines, slipPlan: res.lines[SLIP_LINE], length });
                  haptics.success();
                }}
              />
            </View>
            {thirtyOn && length === 'forever' ? <Button title={X.link} variant="ghost" onPress={() => setPhase('thirty')} /> : null}
          </>
        )
      }
    >
      <Title>{p.title}</Title>
      <Txt variant="callout" tone="soft">
        {p.intro}
      </Txt>
      {doctorExtra ? <Txt variant="bodyStrong">{p.doctorLine}</Txt> : null}
      {signedAt ? (
        <Card tone="tint" style={{ gap: spacing.sm, padding: spacing.lg }}>
          {shown.map((l, i) => (
            <Txt key={i} variant="heading" style={{ color: c.onPrimaryTint }}>
              {l}
            </Txt>
          ))}
        </Card>
      ) : (
        <Card tone="tint" style={{ gap: spacing.sm, padding: spacing.md }}>
          {lines.map((l, i) => (
            <View key={i} style={{ gap: spacing.xs }}>
              <PromiseLine
                value={l}
                label={`${p.title} ${i + 1}`}
                onChange={(t) => edit(i, t)}
                onBlur={() => {
                  // The slip line is required: an empty one gets the default back.
                  if (i === SLIP_LINE && !lines[i].trim()) {
                    setLines((prev) => prev.map((x, k) => (k === i ? defaults[i] : x)));
                    setSlipRestored(true);
                  }
                }}
              />
              {i === SLIP_LINE ? (
                <>
                  <Txt variant="callout" tone="soft">
                    {p.slipNote}
                  </Txt>
                  {slipRestored ? (
                    <Txt variant="bodyStrong" style={{ color: c.onPrimaryTint }}>
                      {X.emptySlip}
                    </Txt>
                  ) : null}
                </>
              ) : null}
            </View>
          ))}
        </Card>
      )}
      {signedAt ? (
        promise?.ownLine ? <Txt variant="bodyLarge">{promise.ownLine}</Txt> : null
      ) : (
        <>
          <Field label={p.ownLineLabel} placeholder={fill(p.ownLinePlaceholder, { 'top gain': v.top || F.topGain })} value={own} onChangeText={setOwn} maxLength={120} />
          <Txt variant="label">{p.signLabel}</Txt>
          <SignaturePad key={padKey} onChange={setSig} />
        </>
      )}
      {reply ? <Reply tone="win" text={reply} /> : null}
    </StepLayout>
  );
}

/** 7.6 Celebration. */
export function Celebration({ onNext }: StepProps) {
  const k = days.day7.celebration;
  const now = useNow(60_000);
  const hours = useApp((s) => derive(s, now).hoursFree);
  useEffect(() => {
    haptics.success();
  }, []);
  return (
    <StepLayout footer={<Button title={k.button} onPress={onNext} />}>
      <CelebrationMoment label={k.badge} size={140} />
      <Txt variant="display" style={{ textAlign: 'center' }} accessibilityRole="header">
        {k.title}
      </Txt>
      {k.message.map((line) => (
        <Txt key={line} variant="bodyLarge" style={{ textAlign: 'center' }}>
          {line}
        </Txt>
      ))}
      <Txt variant="heading" tone="primary" style={{ textAlign: 'center', fontVariant: ['tabular-nums'] }}>
        {fill(k.counter, { hours })}
      </Txt>
      <ShareCard text={k.shareText} badge={k.badge} />
    </StepLayout>
  );
}

/** Doctor-plan extra lines on 7.1, 7.4, 7.7 and 7.8: `withdrawal`, `medicine` and all `_dependent` flags. */
function useDoctorExtra(): boolean {
  return useApp((st) => {
    const p = programState(st);
    return p.route === 'withdrawal' || p.route === 'medicine' || (p.pregnancy ?? 'none').endsWith('_dependent');
  });
}

/** 7.7 Your first week: stay safe (must be read before Home opens). The danger list is never shortened. */
export function StaySafe({ onNext }: StepProps) {
  const s = days.day7.staySafe;
  const doctorExtra = useDoctorExtra();
  const lowRisk = useApp((st) =>
    lowRiskLead({
      route: programState(st).route ?? 'safe',
      a1: st.audit?.answers[0],
      d5Fired: Boolean(st.diaryEscalated || st.diaryFlags?.d5Shown),
      d6ShownAt: st.diaryFlags?.d6ShownAt,
      day7Q1: st.day7Answers?.q1,
      now: Date.now(),
    }),
  );
  const c = useColors();
  const emergency = currentRegion().emergency;
  const lead = lowRisk ? s.leadLowRisk : s.body;
  return (
    <StepLayout
      footer={
        <>
          <Button title={s.buttons.ok} onPress={onNext} />
          <Button title={s.buttons.contact} variant="secondary" onPress={() => router.push('/contact')} />
        </>
      }
    >
      <Title>{s.title}</Title>
      <Paragraphs lines={lead.slice(0, -1)} />
      <DangerList lead={fill(lead[lead.length - 1], { 'local emergency number': emergency })} />
      {doctorExtra ? (
        <Card tone="win">
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {s.doctorLine}
          </Txt>
        </Card>
      ) : null}
    </StepLayout>
  );
}

/** 7.8 Tonight. Finishing it completes Day 7. */
export function Tonight({ onExit }: StepProps) {
  const t = days.day7.tonight;
  const doctorExtra = useDoctorExtra();
  const vars = useApp((st) => ({
    drinking: st.numbers?.drinkingTime,
    plan: st.eveningPlan?.trim() || st.plans.find((x) => x.kind === 'trigger')?.thenText?.trim(),
    morning: st.plan24?.morningThing?.trim(),
  }));
  // [my plan] falls back to the 7.4 default; [morning thing] empty hides "Your one thing".
  const body = t.body.map((l) =>
    fill(l, { 'usual drinking time': vars.drinking ?? '', 'my plan': vars.plan || days.day7.promise.fallbacks.plan, 'morning thing': vars.morning ?? '' }),
  );
  if (!vars.morning) body[4] = t.morningNoThing;
  const lines = doctorExtra ? [...body.slice(0, 2), t.medicineLine, ...body.slice(2)] : body;
  return (
    <StepLayout
      illustration="myth"
      footer={
        <Button
          title={t.button}
          onPress={() => {
            actions.completeDay(7);
            onExit();
          }}
        />
      }
    >
      <Title>{t.title}</Title>
      <Paragraphs lines={lines} />
      <TaskCard day={7} />
    </StepLayout>
  );
}
