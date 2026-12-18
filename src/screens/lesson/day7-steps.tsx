import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';

import { CelebrationMoment } from '@/components/celebration';
import { Bullets, Paragraphs, SourceLinks } from '@/components/copy-text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Field, Reply, Segmented } from '@/components/controls';
import { StepLayout } from '@/components/step-layout';
import { ShareCard } from '@/components/share-card';
import { SignaturePad } from '@/components/signature-pad';
import { Title, Txt } from '@/components/text';
import { day0, days } from '@/content';
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { setState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { derive, programState } from '@/store/derived';
import { noDrinkDay7 } from '@/logic/safety';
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
  const route = useApp((s) => s.route);
  const { pregnancy = 'none' } = useApp(programState);
  const redo = useApp((s) => Boolean(s.slipRedo));
  // Pregnancy flags and a redo after a slip always use the no-drink Day 7. Pregnant users see
  // question 2 only; a redo has no planned drink, so it skips the drink questions (2 and 3).
  const forcedNoDrink = noDrinkDay7({ flag: pregnancy, redo });
  const questions: (1 | 2 | 3)[] = pregnancy !== 'none' ? [2] : redo ? [1] : [1, 2, 3];
  const first = questions[0];
  const choosesDrink = route === 'doctor' && !forcedNoDrink;
  const [phase, setPhase] = useState<Phase>(choosesDrink ? { kind: 'doctorChoice' } : { kind: 'question', q: first });
  // A fresh start of Day 7 begins with the drink version unless it is forced off; answers below can switch it off.
  useEffect(() => setNoDrink(forcedNoDrink), [forcedNoDrink]);

  const header = (
    <>
      <Title>{b.title}</Title>
      {route === 'doctor' ? (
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
  if (noDrink) {
    return (
      <StepLayout illustration="lastSipNoDrink" footer={<Button title={g.buttons.ready} onPress={onNext} />}>
        <Title>{g.title}</Title>
        <Paragraphs lines={g.noDrinkBody} />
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

/** 7.4 My promise: read it out loud, sign with a finger. Signing starts the counter. */
export function PromiseStep({ onNext }: StepProps) {
  const p = days.day7.promise;
  const c = useColors();
  const { width, fontScale } = useWindowDimensions();
  const stack = width < 370 || fontScale > 1.3;
  const [own, setOwn] = useState('');
  const [sig, setSig] = useState('');
  const [padKey, setPadKey] = useState(0);
  const promise = useApp((s) => s.promise);
  const signedAt = promise?.signedAt && Number.isFinite(new Date(promise.signedAt).getTime()) ? promise.signedAt : undefined;
  const fmt = (ts: number, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(undefined, opts).format(ts);
  return (
    <StepLayout
      footer={
        signedAt ? (
          <Button title={day0.auditC.button} onPress={onNext} />
        ) : (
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
                actions.signPromise(own, sig);
                haptics.success();
              }}
            />
          </View>
        )
      }
    >
      <Title>{p.title}</Title>
      <Txt variant="callout" tone="soft">
        {p.intro}
      </Txt>
      <Card tone="tint" style={{ gap: spacing.sm, padding: spacing.lg }}>
        {p.text.map((l) => (
          <Txt key={l} variant="heading" style={{ color: c.onPrimaryTint }}>
            {l}
          </Txt>
        ))}
      </Card>
      {signedAt ? (
        promise?.ownLine ? <Txt variant="bodyLarge">{promise.ownLine}</Txt> : null
      ) : (
        <>
          <Field label={p.ownLineLabel} placeholder={p.ownLinePlaceholder} value={own} onChangeText={setOwn} maxLength={120} />
          <Txt variant="label">{p.signLabel}</Txt>
          <SignaturePad key={padKey} onChange={setSig} />
        </>
      )}
      {signedAt ? (
        <Reply tone="win" text={fill(p.reply, { date: fmt(signedAt, { dateStyle: 'long' }), time: fmt(signedAt, { timeStyle: 'short' }) })} />
      ) : null}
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
      <Txt variant="bodyLarge" style={{ textAlign: 'center' }}>
        {k.message}
      </Txt>
      <Txt variant="heading" tone="primary" style={{ textAlign: 'center', fontVariant: ['tabular-nums'] }}>
        {fill(k.counter, { hours })}
      </Txt>
      <ShareCard text={k.shareText} badge={k.badge} />
    </StepLayout>
  );
}

/** 7.7 Your first week: stay safe (must be read before Home opens). */
export function StaySafe({ onNext }: StepProps) {
  const s = days.day7.staySafe;
  const route = useApp((st) => st.route);
  const c = useColors();
  const emergency = currentRegion().emergency;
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
      <Paragraphs lines={s.body.map((l) => fill(l, { 'local emergency number': emergency }))} />
      <Card tone="sos">
        <Bullets items={s.signs} variant="bodyLarge" />
      </Card>
      <Txt variant="body">{stripSources(s.after)}</Txt>
      <SourceLinks tags={sourcesOf(s.after)} />
      {route === 'doctor' ? (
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
      <Paragraphs lines={t.body} />
      <TaskCard day={7} />
    </StepLayout>
  );
}
