import { Contact } from 'expo-contacts';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, Share, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Paragraphs, SourceLinks } from '@/components/copy-text';
import { Choice, Field, Reply, Segmented, Stepper, type InputRef } from '@/components/controls';
import { Icon } from '@/components/icon';
import { PickerField } from '@/components/picker-field';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { env } from '@/config/env';
import { day0 } from '@/content';
import { featureOn } from '@/config/features';
import type { AuditAnswers } from '@/logic/audit';
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { daysBetween } from '@/logic/day7';
import { costPerDrinkOf, drinksPerWeekOf, SERVING_IDS } from '@/logic/money';
import {
  BABY_TICKS,
  checkReasons,
  CONDITIONS,
  doctorBody,
  doctorTopLines,
  emptyAnswers,
  epilepsyLine,
  gad2Score,
  keepDrinkingLine,
  moodCardParts,
  phq2Score,
  routeScreen,
  S3_OPTIONS,
  safetyQuestions,
  showsSuicideQuestion,
  type SafetyAnswers,
  type SafetyQuestionId,
} from '@/logic/safety';
import { formatClock, localDateKey, parseClock } from '@/logic/time';
import { haptics } from '@/lib/haptics';
import { getState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { programState, safetyInputOf } from '@/store/derived';
import { spacing, useColors, useTypography } from '@/theme';

import { callHelpline, DangerList, replacementText, TopLine } from '../safety/common';

import type { StepProps } from './types';

const NEXT = day0.auditC.button;

/** Small "2 of 7" counter above one-question-per-screen quizzes. */
export function QuestionCount({ n, of }: { n: number; of: number }) {
  return (
    <Txt variant="label" tone="primary" style={{ fontVariant: ['tabular-nums'] }}>
      {`${n} / ${of}`}
    </Txt>
  );
}

export function Welcome({ onNext }: StepProps) {
  const w = day0.welcome;
  const { fonts } = useTypography();
  const c = useColors();
  return (
    <StepLayout illustration="welcome" footer={<Button title={w.button} onPress={onNext} />}>
      <Title>{w.title}</Title>
      <Txt variant="bodyLarge" style={{ fontFamily: fonts.heading, fontSize: 21, lineHeight: 29 }}>
        {w.body[0]}
      </Txt>
      <Paragraphs lines={w.body.slice(1)} />
      <Card tone="tint" style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Icon name="shield" size={20} color={c.onPrimaryTint} />
        <Txt variant="callout" style={{ color: c.onPrimaryTint, flex: 1 }}>{w.smallPrint}</Txt>
      </Card>
    </StepLayout>
  );
}

/** "What counts as one drink?" behind a tappable helper (0.2 Q2, D.2, 0.6 field 2). */
export function DrinkPicture({ helper, startOpen = false }: { helper: string; startOpen?: boolean }) {
  const P = day0.drinkPicture;
  const c = useColors();
  const [open, setOpen] = useState(startOpen);
  return (
    <Pressable onPress={() => setOpen((v) => !v)} accessibilityRole="button" accessibilityState={{ expanded: open }}>
      <Card tone="win" style={{ gap: spacing.xs }}>
        <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' }}>
          <Icon name="glass" color={c.winIcon} />
          <Txt variant="label" style={{ color: c.onWinSoft, flex: 1 }}>
            {helper}
          </Txt>
        </View>
        {open ? (
          <View style={{ gap: spacing.xs }}>
            <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>{P.title}</Txt>
            <Txt variant="callout" style={{ color: c.onWinSoft }}>{stripSources(P.lead)}</Txt>
            <Txt variant="callout" style={{ color: c.onWinSoft }}>{P.countIntro}</Txt>
            {P.items.map((i) => (
              <Txt key={i} variant="callout" style={{ color: c.onWinSoft }}>{`• ${i}`}</Txt>
            ))}
            <Txt variant="callout" style={{ color: c.onWinSoft }}>{P.end}</Txt>
            <SourceLinks tags={sourcesOf(P.lead)} />
            <Button size="md" title={P.button} variant="secondary" onPress={() => setOpen(false)} />
          </View>
        ) : null}
      </Card>
    </Pressable>
  );
}

const today = () => localDateKey(Date.now());
const dateLabel = (d: Date) => new Intl.DateTimeFormat(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(d);

type AuditPhase = 'questions' | 'whichFits' | 'lastDrink';

/**
 * 0.2 AUDIT-C, one question per screen, with 0.2n after "Never": "Which fits you best?",
 * "When was your last drink?", then (last drink in the last 7 days) the three questions
 * again for "a normal week before you stopped". Old stops skip Questions 2 and 3.
 */
export function Audit({ onNext }: StepProps) {
  const a = day0.auditC;
  const W = day0.whichFits;
  const [phase, setPhase] = useState<AuditPhase>('questions');
  const [reask, setReask] = useState(false);
  const [q, setQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [fits, setFits] = useState<number | null>(null);
  const [stopDate, setStopDate] = useState<Date | null>(null);
  const question = a.questions[q];
  const picked = answers[q];

  if (phase === 'whichFits') {
    const stopped = fits === 0 || fits === 1;
    return (
      <StepLayout
        footer={
          fits === 2 ? (
            <>
              <Button title={W.buttonsNotDrinking.share} icon="share" variant="secondary" onPress={() => void Share.share({ message: env.shareUrl || 'LastSip' }).catch(() => undefined)} />
              <Button title={W.buttonsNotDrinking.help} variant="secondary" onPress={() => router.push('/help-someone')} />
            </>
          ) : (
            <Button title={W.button} disabled={!stopped} onPress={() => setPhase('lastDrink')} />
          )
        }
      >
        <Title>{W.title}</Title>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {W.options.map((o, i) => (
            <Choice key={o} label={o} selected={fits === i} onPress={() => setFits(i)} />
          ))}
        </View>
        {stopped ? <Reply tone="win" text={W.replyStopped} /> : null}
        {fits === 2 ? <Reply text={W.replyNotDrinking} /> : null}
      </StepLayout>
    );
  }

  if (phase === 'lastDrink') {
    const L = W.lastDrink;
    return (
      <StepLayout
        footer={
          <Button
            title={L.button}
            disabled={!stopDate}
            onPress={() => {
              const key = localDateKey(stopDate!.getTime());
              actions.setAlreadyStopped(key);
              if (daysBetween(key, today()) <= 7) {
                setReask(true);
                setAnswers([]);
                setQ(0);
                setPhase('questions');
              } else {
                // Old stop: skip Questions 2 and 3, 0.2r and S1 to S3.
                actions.clearAudit();
                onNext();
              }
            }}
          />
        }
      >
        <Title>{L.title}</Title>
        <PickerField
          label={L.title}
          helper={L.helper}
          mode="date"
          value={stopDate}
          display={stopDate ? dateLabel(stopDate) : ''}
          placeholder=" "
          maximumDate={new Date()}
          onChange={setStopDate}
          icon="calendar"
        />
      </StepLayout>
    );
  }

  return (
    <StepLayout
      key={`${reask}-${q}`}
      footer={
        <Button
          title={a.button}
          disabled={picked === undefined}
          onPress={() => {
            if (q === 0 && !reask && picked === 0) {
              // "Never": 0.2n.
              setPhase('whichFits');
              return;
            }
            if (q < 2) {
              setQ(q + 1);
              return;
            }
            if (!reask) actions.setAlreadyStopped(undefined);
            actions.saveAudit(answers as unknown as AuditAnswers);
            haptics.success();
            onNext();
          }}
        />
      }
    >
      {q === 0 && !reask ? (
        <>
          <Txt variant="callout" tone="soft">
            {stripSources(a.intro)}
          </Txt>
          <SourceLinks tags={sourcesOf(a.intro)} />
        </>
      ) : null}
      {reask ? <TopLineCard text={a.recentStopLine} /> : null}
      <QuestionCount n={q + 1} of={3} />
      <Title>{question.text}</Title>
      {'helper' in question && question.helper ? <DrinkPicture helper={question.helper} /> : null}
      <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
        {question.options.map((o, i) => (
          <Choice
            key={o}
            label={o}
            selected={picked === i}
            onPress={() => {
              const next = [...answers];
              next[q] = i;
              setAnswers(next.slice(0, q + 1));
            }}
          />
        ))}
      </View>
    </StepLayout>
  );
}

function TopLineCard({ text }: { text: string }) {
  const c = useColors();
  return (
    <Card tone="tint">
      <Txt variant="bodyStrong" style={{ color: c.onPrimaryTint }}>
        {text}
      </Txt>
    </Card>
  );
}

const S3_LABELS = day0.safetyCheck.s3Options;

/** 0.3 Safety check: S1 to S9b, one per screen (S3, S9b and the S1 to S3 skip follow 7.1). */
export function Safety({ onNext }: StepProps) {
  const s = day0.safetyCheck;
  const st = useApp((x) => ({ a1: x.audit?.answers[0], stopped: x.alreadyStopped, stopDate: x.stopDate }));
  const daysAgo = st.stopDate ? daysBetween(st.stopDate, today()) : undefined;
  const oldStop = Boolean(st.stopped) && (daysAgo ?? 0) >= 8;
  const recentStop = Boolean(st.stopped) && !oldStop;
  const [ans, setAns] = useState<SafetyAnswers>(() => ({ ...emptyAnswers(), s1: undefined, s2: undefined }));
  const [touched, setTouched] = useState<Partial<Record<SafetyQuestionId, boolean>>>({});
  const order = safetyQuestions({ a1: st.a1, oldStop, s9: ans.s9 });
  const [q, setQ] = useState(0);
  const id = order[q];
  const last = q === order.length - 1;
  const answered = Boolean(touched[id]);
  const set = (patch: Partial<SafetyAnswers>) => {
    setAns((prev) => ({ ...prev, ...patch }));
    setTouched((t) => ({ ...t, [id]: true }));
  };

  let flagged = false;
  let body: React.ReactNode;
  if (id === 's3') {
    const idx = ans.s3 === 'notAsked' ? -1 : S3_OPTIONS.indexOf(ans.s3);
    flagged = idx >= 2;
    body = (
      <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
        {S3_LABELS.map((o, i) => (
          <Choice key={o} label={o} selected={idx === i} onPress={() => set({ s3: S3_OPTIONS[i] })} />
        ))}
      </View>
    );
  } else if (id === 's6' || id === 's7') {
    const values = id === 's6' ? CONDITIONS : BABY_TICKS;
    const labels = id === 's6' ? s.s6Options : s.s7Options;
    const current = ans[id] as string[];
    const none = answered && current.length === 0;
    flagged = current.length > 0;
    body = (
      <View style={{ gap: spacing.sm }}>
        {labels.map((o, i) => (
          <Choice
            key={o}
            multi
            label={o}
            selected={current.includes(values[i])}
            onPress={() => {
              const v = values[i];
              set({ [id]: current.includes(v) ? current.filter((x) => x !== v) : [...current, v] } as Partial<SafetyAnswers>);
            }}
          />
        ))}
        <Choice multi label={s.noneOfThese} selected={none} onPress={() => set({ [id]: [] } as Partial<SafetyAnswers>)} />
      </View>
    );
  } else {
    const v = ans[id] as boolean | 'notAsked' | undefined;
    flagged = v === true;
    body = (
      <Segmented
        options={[
          { id: 'yes', label: s.yes },
          { id: 'no', label: s.no },
        ]}
        value={!answered ? null : v === true ? 'yes' : 'no'}
        onChange={(x) => set({ [id]: x === 'yes' } as Partial<SafetyAnswers>)}
      />
    );
  }
  const helper = (id === 's1' || id === 's2' || id === 's3') && recentStop ? s.helpers.recentStop : id === 's6' ? s.helpers.s6 : id === 's8' ? s.helpers.s8 : null;

  return (
    <StepLayout
      key={id}
      footer={
        <Button
          title={last ? s.lastButton : NEXT}
          disabled={!answered}
          onPress={() => {
            if (!last) {
              setQ(q + 1);
              return;
            }
            const final: SafetyAnswers = {
              ...ans,
              s1: order.includes('s1') ? Boolean(ans.s1) : undefined,
              s2: order.includes('s2') ? Boolean(ans.s2) : undefined,
              s3: order.includes('s3') ? ans.s3 : 'notAsked',
              s9b: ans.s9 ? ans.s9b : 'notAsked',
            };
            actions.saveSafety(final);
            onNext();
          }}
        />
      }
    >
      {q === 0 ? (
        <Txt variant="callout" tone="soft">
          {s.intro}
        </Txt>
      ) : null}
      <QuestionCount n={q + 1} of={order.length} />
      <Title>{s.questions[id]}</Title>
      {helper ? (
        <Txt variant="callout" tone="soft">
          {helper}
        </Txt>
      ) : null}
      {body}
      {answered ? (
        <Animated.View entering={FadeInDown.duration(220)}>
          <Reply text={flagged ? s.replyYes : s.replyNo} />
        </Animated.View>
      ) : null}
    </StepLayout>
  );
}

type MoodPhase = 'questions' | 'oneMore' | 'card';

/** 0.3b: PHQ-2 and GAD-2, then "One more question" (PHQ-2 3+), then the mood card (either pair 3+). */
export function Mood({ onNext }: StepProps) {
  const m = day0.mood;
  const c = useColors();
  const [q, setQ] = useState(0);
  const [picks, setPicks] = useState<(number | undefined)[]>([]);
  const [phase, setPhase] = useState<MoodPhase>('questions');
  const [sq, setSq] = useState<'yes' | 'no' | 'rather' | null>(null);
  const pick = picks[q];
  const last = q === m.questions.length - 1;
  const scores = () => ({ phq2: phq2Score(picks[0] ?? 0, picks[1] ?? 0), gad2: gad2Score(picks[2] ?? 0, picks[3] ?? 0) });
  const afterQuestion = () => {
    const { phq2, gad2 } = scores();
    if (moodCardParts(phq2, gad2).length) setPhase('card');
    else onNext();
  };

  if (phase === 'oneMore') {
    const O = m.oneMore;
    return (
      <StepLayout
        footer={
          sq === 'no' ? (
            <Button title={NEXT} onPress={afterQuestion} />
          ) : sq === 'rather' ? (
            <>
              <Button title={O.buttonsRather.help} variant="secondary" onPress={() => router.push('/crisis?from=setup')} />
              <Button title={O.buttonsRather.next} onPress={afterQuestion} />
            </>
          ) : null
        }
      >
        <Title>{O.title}</Title>
        <Txt variant="bodyLarge">{O.body}</Txt>
        <Txt variant="bodyStrong">{O.question}</Txt>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {(['yes', 'no', 'rather'] as const).map((k) => (
            <Choice
              key={k}
              label={O.options[k]}
              selected={sq === k}
              onPress={() => {
                setSq(k);
                actions.saveSuicideAnswer(k === 'rather' ? 'rather_not' : k);
                if (k === 'yes') {
                  // The crisis card's "Back to setup" returns to the mood card.
                  setPhase('card');
                  router.push('/crisis?from=setup');
                }
              }}
            />
          ))}
        </View>
        {sq === 'no' ? <Reply text={O.replyNo} /> : null}
        {sq === 'rather' ? <Reply text={O.replyRather} /> : null}
      </StepLayout>
    );
  }

  if (phase === 'card') {
    const { phq2, gad2 } = scores();
    const parts = moodCardParts(phq2, gad2);
    const lines = [...(parts.includes('lowMood') ? m.card.lowMood : []), ...(parts.includes('worry') ? [m.card.worry] : []), ...m.card.always];
    return (
      <StepLayout
        footer={
          <>
            <Button title={m.card.buttons.next} onPress={onNext} />
            <Button title={m.card.buttons.clinic} variant="secondary" onPress={() => router.push('/clinics')} />
          </>
        }
      >
        <Title>{m.card.title}</Title>
        <Paragraphs lines={lines} />
        <Card tone="sos" style={{ gap: spacing.sm }}>
          <Txt variant="bodyStrong" style={{ color: c.onSosSoft }}>
            {m.card.redBox}
          </Txt>
          <Button title={m.card.redButton} variant="sos" icon="phone" onPress={() => router.push('/crisis?from=setup')} />
        </Card>
      </StepLayout>
    );
  }

  return (
    <StepLayout
      key={q}
      footer={
        <Button
          title={last ? m.lastButton : NEXT}
          disabled={pick === undefined}
          onPress={() => {
            if (!last) {
              setQ(q + 1);
              return;
            }
            actions.saveMood(picks as [number, number, number, number]);
            if (showsSuicideQuestion(scores().phq2)) setPhase('oneMore');
            else afterQuestion();
          }}
        />
      }
    >
      {q === 0 ? (
        <Txt variant="callout" tone="soft">
          {m.intro}
        </Txt>
      ) : null}
      <QuestionCount n={q + 1} of={m.questions.length} />
      <Title>{m.questions[q]}</Title>
      {m.options.map((o, i) => (
        <Choice key={o} label={o} selected={pick === i} onPress={() => setPicks(Object.assign([...picks], { [q]: i }))} />
      ))}
      <Pressable accessibilityRole="link" onPress={() => router.push('/crisis?from=setup')} hitSlop={8} style={{ minHeight: 48, justifyContent: 'center' }}>
        <Txt variant="callout" tone="primary" style={{ textDecorationLine: 'underline' }}>
          {m.crisisLink}
        </Txt>
      </Pressable>
    </StepLayout>
  );
}

/** 0.4a Good news, 0.4b See a doctor first, 0.4c Tell a doctor this week, or 0.4d Let's keep you safe this week. */
export function Result({ onNext }: StepProps) {
  const screen = useApp((s) => {
    const input = safetyInputOf(s);
    return input ? routeScreen(input) : '0.4a';
  });
  if (screen === '0.4b') return <SeeDoctor onNext={onNext} />;
  if (screen === '0.4c') return <TellDoctor onNext={onNext} />;
  if (screen === '0.4d') return <KeepSafe onNext={onNext} />;
  return <SafeToContinue onNext={onNext} />;
}

function SafeToContinue({ onNext }: { onNext: () => void }) {
  const g = day0.safeToContinue;
  const { pregnancy = 'none' } = useApp(programState);
  return (
    <StepLayout illustration="safe" footer={<Button title={g.button} onPress={onNext} />}>
      {pregnancy !== 'none' ? <TopLine text={day0.babyFlags.topLine[pregnancy]} /> : null}
      <Title>{g.title}</Title>
      <Paragraphs lines={g.body} />
    </StepLayout>
  );
}

function PlanList({ items }: { items: readonly string[] }) {
  return (
    <Card style={{ gap: spacing.sm }}>
      <Txt variant="heading">{day0.seeDoctor.planIntro}</Txt>
      <Paragraphs lines={items} variant="callout" numbered />
    </Card>
  );
}

function SeeDoctor({ onNext }: { onNext: () => void }) {
  const d = day0.seeDoctor;
  const input = useApp((s) => safetyInputOf(s));
  const { pregnancy = 'none' } = useApp(programState);
  const outcome = useApp((s) => s.doctorPlan.outcome);
  const { width, fontScale } = useWindowDimensions();
  const stack = width < 370 || fontScale > 1.3;
  const [later, setLater] = useState(false);
  if (!input) return null;
  const body = doctorBody(input);
  const isA = body !== 'B';
  const paragraphs = body === 'B' ? [d.bodyB[0], `${d.bodyB[1]}. ${d.bodyB[2]}`] : body === 'A_pastFit' ? [d.bodyAPastFit, ...d.bodyA.slice(1)] : d.bodyA;
  const plan = isA ? d.planA : d.planB;
  const keep = keepDrinkingLine(input);
  const replacement = replacementText(keep);
  return (
    <StepLayout
      footer={
        <>
          {later || outcome ? (
            <Button title={day0.safeToContinue.button} onPress={onNext} />
          ) : (
            <Button
              title={d.buttons.later}
              variant="secondary"
              onPress={() => {
                const n = actions.doctorRemindLater();
                if (n >= 2) router.push('/doctor-help');
                setLater(true);
              }}
            />
          )}
          <View style={{ flexDirection: stack ? 'column' : 'row', gap: spacing.sm }}>
            <Button size="md" style={stack ? undefined : { flex: 1 }} title={d.buttons.summary} variant="secondary" onPress={() => router.push('/doctor-summary')} />
            <Button size="md" style={stack ? undefined : { flex: 1 }} title={d.buttons.clinic} variant="secondary" onPress={() => router.push('/clinics?from=doctor')} />
          </View>
          <Button title={d.buttons.talked} variant={outcome ? 'secondary' : 'primary'} onPress={() => router.push('/doctor')} />
        </>
      }
    >
      <Title>{d.title}</Title>
      {pregnancy !== 'none' ? <TopLine text={day0.babyFlags.topLine[pregnancy]} /> : null}
      {doctorTopLines(input).map((k) => (
        <TopLine key={k} text={d.topLines[k]} />
      ))}
      <Paragraphs lines={paragraphs} variant="body" />
      <PlanList items={replacement && isA ? [replacement, ...plan.slice(1)] : plan} />
      <Txt variant="bodyStrong" tone="primary">
        {d.closedLine}
      </Txt>
      <Pressable accessibilityRole="link" onPress={() => router.push('/doctor-help')} hitSlop={8} style={{ minHeight: 44, justifyContent: 'center' }}>
        <Txt variant="callout" tone="primary" style={{ textDecorationLine: 'underline' }}>
          {d.link}
        </Txt>
      </Pressable>
      {later ? <Reply text={isA ? d.laterReply : d.laterReplyB} /> : null}
    </StepLayout>
  );
}

function TellDoctor({ onNext }: { onNext: () => void }) {
  const t = day0.tellDoctor;
  const input = useApp((s) => safetyInputOf(s));
  const { pregnancy = 'none' } = useApp(programState);
  const [done, setDone] = useState(false);
  if (!input) return null;
  const pregnantStopNow = pregnancy === 'pregnant_stop_now';
  const reasons = checkReasons(input).map((r) => (r === 'epilepsy' && epilepsyLine(input) === 'binge' ? t.reasons.epilepsyBinge : t.reasons[r]));
  const plan = pregnantStopNow ? [t.plan[0], t.plan[1], t.pregnantDay7] : t.plan;
  return (
    <StepLayout
      footer={
        done ? (
          <Button title={NEXT} onPress={onNext} />
        ) : (
          <>
            <Button title={t.buttons.next} onPress={() => setDone(true)} />
            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
              <Button size="md" style={{ flex: 1 }} title={t.buttons.summary} variant="secondary" onPress={() => router.push('/doctor-summary')} />
              <Button size="md" style={{ flex: 1 }} title={t.buttons.clinic} variant="secondary" onPress={() => router.push('/clinics?from=doctor')} />
            </View>
          </>
        )
      }
    >
      <Title>{t.title}</Title>
      {pregnancy !== 'none' ? <TopLine text={day0.babyFlags.topLine[pregnancy]} /> : null}
      <TopLine text={pregnantStopNow ? `${t.topLineStart} ${t.pregnantDay7}` : t.topLine} />
      <Paragraphs lines={reasons} variant="body" />
      <PlanList items={plan} />
      {done ? <Reply tone="win" text={t.reply} /> : null}
    </StepLayout>
  );
}

function KeepSafe({ onNext }: { onNext: () => void }) {
  const k = day0.keepSafe;
  const stopDate = useApp((s) => s.stopDate);
  const n = stopDate ? daysBetween(stopDate, today()) : 0;
  const shakes = featureOn('recentStopShakesLine');
  return (
    <StepLayout
      footer={
        <>
          <Button title={k.buttons.helpline} icon="phone" onPress={callHelpline} />
          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            <Button size="md" style={{ flex: 1 }} title={k.buttons.clinic} variant="secondary" onPress={() => router.push('/clinics?from=doctor')} />
            <Button size="md" style={{ flex: 1 }} title={k.buttons.summary} variant="secondary" onPress={() => router.push('/doctor-summary')} />
          </View>
          <Button title={k.buttons.talked} variant="secondary" onPress={() => router.push('/doctor')} />
          {/* The copy has no way on from 0.4d; "Continue" is the nearest approved label (docs/CONTENT.md). */}
          <Button title={day0.safeToContinue.button} variant="ghost" onPress={onNext} />
        </>
      }
    >
      <Title>{k.title}</Title>
      <Paragraphs lines={[fill(k.body[0], { N: n }), ...k.body.slice(1), ...(shakes ? [k.shakesLine] : [])]} variant="body" />
      <DangerList lead={fill(k.callIntro, { 'local emergency number': currentRegion().emergency })} timing={false} />
    </StepLayout>
  );
}

/** 0.5 Your why. Also used from Profile ("My reasons", Edit). */
export function Why({ onNext }: StepProps) {
  const w = day0.yourWhy;
  const saved = getState().reasons;
  const stopped = useApp((s) => Boolean(s.alreadyStopped));
  const [r, setR] = useState<string[]>([saved[0] ?? '', saved[1] ?? '', saved[2] ?? '']);
  const reasonRefs = useRef<(InputRef | null)[]>([]);
  const [done, setDone] = useState(false);
  return (
    <StepLayout
      footer={
        done ? (
          <Button title={NEXT} onPress={onNext} />
        ) : (
          <Button
            title={w.button}
            disabled={!r[0].trim()}
            onPress={() => {
              actions.setReasons(r);
              haptics.success();
              setDone(true);
            }}
          />
        )
      }
    >
      <Title>{w.title}</Title>
      <Txt variant="bodyLarge">{stopped ? w.questionStopped : w.question}</Txt>
      <Txt variant="callout" tone="soft">
        {w.helper}
      </Txt>
      {w.boxes.map((label, i) => (
        <Field
          key={label}
          label={label}
          value={r[i]}
          onChangeText={(t) => {
            setDone(false);
            setR(r.map((value, index) => index === i ? t : value));
          }}
          maxLength={80}
          ref={(el) => {
            reasonRefs.current[i] = el;
          }}
          returnKeyType={i < 2 ? 'next' : 'done'}
          submitBehavior={i < 2 ? 'submit' : 'blurAndSubmit'}
          onSubmitEditing={() => reasonRefs.current[i + 1]?.focus()}
          autoCapitalize="none"
        />
      ))}
      <Txt variant="caption" tone="soft">
        {w.below}
      </Txt>
      {done ? <Reply text={w.reply} tone="win" /> : null}
    </StepLayout>
  );
}

const clockDate = (v: string | undefined, fallback: number) => {
  const m = parseClock(v) ?? fallback;
  const d = new Date();
  d.setHours(Math.floor(m / 60), m % 60, 0, 0);
  return d;
};
const timeLabel = (d: Date) => new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(d);
/** Copy order Mon..Sun as JavaScript weekdays (0 = Sunday). */
const WEEKDAYS = [1, 2, 3, 4, 5, 6, 0] as const;

/** 0.6 Your numbers (six fields). Also used from Profile ("My numbers", Edit). */
export function NumbersForm({ onNext }: StepProps) {
  const n = day0.yourNumbers;
  const F = n.fields;
  const saved = getState().numbers;
  const stopped = useApp((s) => Boolean(s.alreadyStopped));
  const region = currentRegion();
  const [days, setDays] = useState<number[] | 'varies'>(saved?.drinkDays ?? []);
  const [servings, setServings] = useState<Record<string, number>>(saved?.servings ?? {});
  const [spend, setSpend] = useState(saved?.weeklySpend !== undefined ? String(saved.weeklySpend) : '');
  const [drinking, setDrinking] = useState(clockDate(saved?.drinkingTime, 19 * 60));
  const [wake, setWake] = useState(clockDate(saved?.wakeTime, 7 * 60));
  const [bed, setBed] = useState(clockDate(saved?.bedTime, 23 * 60));
  const [done, setDone] = useState(false);
  const edit = <T,>(update: (value: T) => void) => (value: T) => {
    setDone(false);
    update(value);
  };
  const dpw = drinksPerWeekOf(servings);
  const spendNum = Number(spend.replace(',', '.'));
  const spendNote = spend.trim() !== '' && (!Number.isFinite(spendNum) || spendNum < 0) ? F.weeklySpend.helper : null;
  const daysPicked = days === 'varies' || days.length > 0;
  const valid = daysPicked && spend.trim() !== '' && !spendNote;
  const hm = (d: Date) => formatClock(d.getHours() * 60 + d.getMinutes());
  const toggleDay = (wd: number) => edit(setDays)(days === 'varies' ? [wd] : days.includes(wd) ? days.filter((x) => x !== wd) : [...days, wd]);
  return (
    <StepLayout
      footer={
        done ? (
          <Button title={NEXT} onPress={onNext} />
        ) : (
          <Button
            title={n.button}
            disabled={!valid}
            onPress={() => {
              actions.setNumbers({
                drinksPerWeek: dpw,
                costPerDrink: costPerDrinkOf(spendNum, dpw),
                weeklySpend: spendNum,
                drinkDays: days,
                servings,
                drinkingTime: hm(drinking),
                wakeTime: hm(wake),
                bedTime: hm(bed),
              });
              haptics.success();
              setDone(true);
            }}
          />
        )
      }
    >
      <Title>{n.title}</Title>
      <Txt variant="callout" tone="soft">
        {stopped ? n.introStopped : n.intro}
      </Txt>
      <Txt variant="label">{F.drinkDays.label}</Txt>
      <Txt variant="caption" tone="soft">
        {stopped ? F.drinkDays.helperStopped : F.drinkDays.helper}
      </Txt>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
        {F.drinkDays.days.map((label, i) => (
          <View key={label} style={{ minWidth: 88, flexGrow: 1 }}>
            <Choice multi label={label} selected={days !== 'varies' && days.includes(WEEKDAYS[i])} onPress={() => toggleDay(WEEKDAYS[i])} />
          </View>
        ))}
      </View>
      <Choice multi label={F.drinkDays.varies} selected={days === 'varies'} onPress={() => edit(setDays)(days === 'varies' ? [] : 'varies')} />
      <Txt variant="label">{F.servings.label}</Txt>
      <Txt variant="caption" tone="soft">
        {F.servings.helper}
      </Txt>
      <DrinkPicture helper={F.servings.extraHelper} />
      {F.servings.steppers.map((label, i) => (
        <Stepper
          key={label}
          label={label}
          value={servings[SERVING_IDS[i]] ?? 0}
          onChange={edit((v: number) => setServings((p) => ({ ...p, [SERVING_IDS[i]]: v })))}
          min={0}
          max={100}
          step={0.5}
        />
      ))}
      <Txt variant="bodyStrong" tone="primary">
        {fill(F.servings.live, { 'drinks per week': dpw })}
      </Txt>
      <Field
        label={F.weeklySpend.label}
        helper={F.weeklySpend.helper}
        value={spend}
        onChangeText={edit(setSpend)}
        keyboardType="decimal-pad"
        prefix={region.currency}
        note={spendNote}
        placeholder="0"
      />
      <PickerField label={F.drinkingTime.label} helper={F.drinkingTime.helper} mode="time" value={drinking} display={timeLabel(drinking)} onChange={edit(setDrinking)} icon="glass" />
      <PickerField label={F.wakeTime.label} helper={F.wakeTime.helper} mode="time" value={wake} display={timeLabel(wake)} onChange={edit(setWake)} icon="bulb" />
      <PickerField label={F.bedTime.label} helper={F.bedTime.helper} mode="time" value={bed} display={timeLabel(bed)} onChange={edit(setBed)} icon="moon" />
      {done ? <Reply text={n.reply} tone="win" /> : null}
    </StepLayout>
  );
}

/** 0.6b Add an emergency contact. Also used from Profile and the Emergency screen. */
export function ContactForm({ onNext }: StepProps) {
  const { radius } = useTypography();
  const e = day0.emergencyContact;
  const c = useColors();
  const saved = getState().contact;
  const phoneRef = useRef<InputRef>(null);
  const [name, setName] = useState(saved?.name ?? '');
  const [phone, setPhone] = useState(saved?.phone ?? '');
  const [reply, setReply] = useState<string | null>(null);

  const [picking, setPicking] = useState(false);
  const [pickerUnavailable, setPickerUnavailable] = useState(false);

  const pick = async () => {
    setPicking(true);
    try {
      const contact = await Contact.presentPicker();
      if (!contact) return;
      const [fullName, phones] = await Promise.all([contact.getFullName(), contact.getPhones()]);
      setName(fullName ?? '');
      setPhone(phones[0]?.number ?? '');
    } catch {
      // Keep the manual fields and any existing contact intact if the OS denies access.
      setPickerUnavailable(true);
    } finally {
      setPicking(false);
    }
  };

  return (
    <StepLayout
      footer={
        reply ? (
          <Button title={NEXT} onPress={onNext} />
        ) : (
          <>
            <Button
              title={e.buttons.save}
              disabled={!name.trim() || phone.replace(/\D/g, '').length < 3}
              onPress={() => {
                actions.setContact({ name: name.trim(), phone: phone.trim() });
                haptics.success();
                setReply(fill(e.replySaved, { 'contact name': name.trim() }));
              }}
            />
            <Button title={e.buttons.skip} variant="ghost" onPress={() => setReply(e.replySkip)} />
          </>
        )
      }
    >
      <View style={{ width: 56, height: 56, borderRadius: radius.md, backgroundColor: c.primaryTint, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="phone" color={c.primary} size={26} />
      </View>
      <Title>{e.title}</Title>
      <Txt variant="bodyLarge">{e.body}</Txt>
      {!pickerUnavailable && !reply ? (
        <Button title={e.buttons.contacts} icon="user" variant="secondary" loading={picking} onPress={() => void pick()} />
      ) : null}
      <Field label={e.fields.name} value={name} onChangeText={(value) => { setReply(null); setName(value); }} autoComplete="name" textContentType="name" returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => phoneRef.current?.focus()} />
      <Field ref={phoneRef} returnKeyType="done" label={e.fields.phone} value={phone} onChangeText={(value) => { setReply(null); setPhone(value); }} keyboardType="phone-pad" autoComplete="tel" textContentType="telephoneNumber" />
      {reply ? <Reply text={reply} tone="win" /> : null}
    </StepLayout>
  );
}
