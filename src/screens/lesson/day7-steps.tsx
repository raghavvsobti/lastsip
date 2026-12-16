import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';

import { BadgeArt } from '@/components/badge-art';
import { Bullets, Paragraphs, SourceLinks } from '@/components/copy-text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Choice, Field, Reply } from '@/components/controls';
import { ShareCard } from '@/components/share-card';
import { SignaturePad } from '@/components/signature-pad';
import { Title, Txt } from '@/components/text';
import { day0, days } from '@/content';
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { setState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { derive } from '@/store/derived';
import { useNow } from '@/hooks/use-now';
import { currentRegion } from '@/config/countries';
import { spacing, useColors } from '@/theme';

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
  const [phase, setPhase] = useState<Phase>(route === 'doctor' ? { kind: 'doctorChoice' } : { kind: 'question', q: 1 });
  // A fresh start of Day 7 begins with the drink version; answers below can switch it off.
  useEffect(() => setNoDrink(false), []);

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
      <View style={{ gap: spacing.md }}>
        {header}
        <Button title={b.doctorChoice.withDrink} variant="secondary" onPress={() => { setNoDrink(false); setPhase({ kind: 'question', q: 1 }); }} />
        <Button title={b.doctorChoice.withoutDrink} onPress={() => { setNoDrink(true); setPhase({ kind: 'question', q: 1 }); }} />
      </View>
    );
  }

  if (phase.kind === 'finished') {
    return (
      <View style={{ gap: spacing.md }}>
        {header}
        <Reply text={b.q3.replyNo} />
        <Button title={b.button} onPress={onNext} />
      </View>
    );
  }

  const q = b[`q${phase.q}` as const];
  const answer = phase.answer;
  const next = () => (phase.q === 3 ? onNext() : setPhase({ kind: 'question', q: (phase.q + 1) as 2 | 3 }));
  const answerWith = (yes: boolean) => {
    // Medicine from a doctor to stop drinking: no drink today (no-drink 7.1 and 7.3).
    if (phase.q === 2 && yes) setNoDrink(true);
    setPhase({ ...phase, answer: yes, goOn: false });
  };

  return (
    <View style={{ gap: spacing.md }}>
      {header}
      <Txt variant="caption" tone="muted">{`${phase.q} / 3`}</Txt>
      <Txt variant="heading">{q.text}</Txt>
      <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: spacing.sm }}>
        <View style={{ flex: 1 }}>
          <Choice label={b.yes} selected={answer === true} onPress={() => answerWith(true)} />
        </View>
        <View style={{ flex: 1 }}>
          <Choice label={b.no} selected={answer === false} onPress={() => answerWith(false)} />
        </View>
      </View>

      {answer === false ? (
        <>
          <Reply text={q.replyNo} />
          <Button title={b.button} onPress={phase.q === 3 ? onNext : next} />
        </>
      ) : null}

      {answer === true && phase.q === 1 ? (
        <>
          <Reply text={b.q1.replyYes} />
          {phase.goOn ? (
            <>
              <Reply text={b.q1.replyGoOn} tone="win" />
              <Button title={b.button} onPress={next} />
            </>
          ) : (
            <>
              <Button title={b.q1.buttonsYes.goOn} onPress={() => setPhase({ ...phase, goOn: true })} />
              <Button title={b.q1.buttonsYes.doctor} variant="secondary" onPress={() => router.push('/clinics')} />
            </>
          )}
        </>
      ) : null}

      {answer === true && phase.q === 2 ? (
        <>
          <Reply text={stripSources(b.q2.replyYes)} tone="sos" />
          <SourceLinks tags={sourcesOf(b.q2.replyYes)} />
          <Button title={b.button} onPress={next} />
        </>
      ) : null}

      {answer === true && phase.q === 3 ? (
        <>
          <Reply text={b.q3.replyYes} />
          <Button title={b.q3.buttonsYes.later} variant="secondary" onPress={onExit} />
          <Button title={b.q3.buttonsYes.home} onPress={() => setPhase({ kind: 'finished' })} />
        </>
      ) : null}
    </View>
  );
}

/** 7.1 Get ready (or the no-drink version). */
export function GetReady({ onNext }: StepProps) {
  const g = days.day7.getReady;
  const noDrink = useApp((s) => s.day7?.noDrink ?? false);
  if (noDrink) {
    return (
      <View style={{ gap: spacing.md }}>
        <Title>{g.title}</Title>
        <Paragraphs lines={g.noDrinkBody} />
        <Button title={g.buttons.ready} onPress={onNext} />
      </View>
    );
  }
  return (
    <View style={{ gap: spacing.md }}>
      <Title>{g.title}</Title>
      <Paragraphs lines={g.body} />
      <Txt variant="bodyStrong">{g.needIntro}</Txt>
      <Bullets items={g.need} variant="bodyLarge" />
      <Txt variant="callout" tone="soft">
        {g.noDrinkHint}
      </Txt>
      <Button title={g.buttons.ready} onPress={onNext} />
      <Button
        title={g.buttons.noDrink}
        variant="secondary"
        onPress={() => {
          setNoDrink(true);
          onNext();
        }}
      />
    </View>
  );
}

/** 7.2 Your reasons, one per screen, large text, tap to go on. */
export function Reasons({ onNext }: StepProps) {
  const r = days.day7.reasons;
  const reasons = useApp((s) => s.reasons.filter(Boolean));
  const screens = [r.lead, ...reasons, r.last];
  const [i, setI] = useState(0);
  const last = i === screens.length - 1;
  const c = useColors();
  return (
    <View style={{ gap: spacing.lg }}>
      <Title>{r.title}</Title>
      <Pressable
        onPress={() => !last && setI(i + 1)}
        accessibilityRole="button"
        accessibilityLabel={screens[i]}
        style={{ minHeight: 280, borderRadius: 24, backgroundColor: c.hero, padding: spacing.lg, justifyContent: 'center' }}
      >
        <Txt variant={i > 0 && !last ? 'display' : 'heading'} tone="onHero" style={{ textAlign: 'center' }}>
          {screens[i]}
        </Txt>
      </Pressable>
      {last ? <Button title={r.button} onPress={onNext} /> : <Button title={day0.auditC.button} variant="secondary" onPress={() => setI(i + 1)} />}
    </View>
  );
}

/** 7.4 My promise: read it out loud, sign with a finger. Signing starts the counter. */
export function PromiseStep({ onNext }: StepProps) {
  const p = days.day7.promise;
  const c = useColors();
  const [own, setOwn] = useState('');
  const [sig, setSig] = useState('');
  const [padKey, setPadKey] = useState(0);
  const signedAt = useApp((s) => s.promise?.signedAt);
  const fmt = (ts: number, opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(undefined, opts).format(ts);
  return (
    <View style={{ gap: spacing.md }}>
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
      <Field label={p.ownLineLabel} placeholder={p.ownLinePlaceholder} value={own} onChangeText={setOwn} maxLength={120} />
      <Txt variant="label">{p.signLabel}</Txt>
      <SignaturePad key={padKey} onChange={setSig} />
      {signedAt ? (
        <>
          <Reply tone="win" text={fill(p.reply, { date: fmt(signedAt, { dateStyle: 'long' }), time: fmt(signedAt, { timeStyle: 'short' }) })} />
          <Button title={day0.auditC.button} onPress={onNext} />
        </>
      ) : (
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <Button
            title={p.buttons.clear}
            variant="secondary"
            style={{ flex: 1 }}
            onPress={() => {
              setSig('');
              setPadKey((k) => k + 1);
            }}
          />
          <Button title={p.buttons.sign} style={{ flex: 2 }} disabled={sig.length < 12} onPress={() => actions.signPromise(own, sig)} />
        </View>
      )}
    </View>
  );
}

/** 7.6 Celebration. */
export function Celebration({ onNext }: StepProps) {
  const k = days.day7.celebration;
  const now = useNow(60_000);
  const hours = useApp((s) => derive(s, now).hoursFree);
  return (
    <View style={{ gap: spacing.md, alignItems: 'stretch' }}>
      <View style={{ alignItems: 'center', gap: spacing.sm }}>
        <BadgeArt earned size={112} />
        <Txt variant="label" tone="win">
          {k.badge}
        </Txt>
        <Title style={{ textAlign: 'center' }}>{k.title}</Title>
        <Txt variant="bodyLarge" style={{ textAlign: 'center' }}>
          {k.message}
        </Txt>
        <Txt variant="bodyStrong" tone="primary" style={{ fontVariant: ['tabular-nums'] }}>
          {fill(k.counter, { hours })}
        </Txt>
      </View>
      <ShareCard text={k.shareText} badge={k.badge} />
      <Button title={k.button} onPress={onNext} />
    </View>
  );
}

/** 7.7 Your first week: stay safe (must be read before Home opens). */
export function StaySafe({ onNext }: StepProps) {
  const s = days.day7.staySafe;
  const route = useApp((st) => st.route);
  const c = useColors();
  const emergency = currentRegion().emergency;
  return (
    <View style={{ gap: spacing.md }}>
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
      <Button title={s.buttons.contact} variant="secondary" onPress={() => router.push('/contact')} />
      <Button title={s.buttons.ok} onPress={onNext} />
    </View>
  );
}

/** 7.8 Tonight. Finishing it completes Day 7. */
export function Tonight({ onExit }: StepProps) {
  const t = days.day7.tonight;
  return (
    <View style={{ gap: spacing.md }}>
      <Title>{t.title}</Title>
      <Paragraphs lines={t.body} />
      <Button
        title={t.button}
        onPress={() => {
          actions.completeDay(7);
          onExit();
        }}
      />
    </View>
  );
}
