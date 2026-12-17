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
import { auditBand, auditScore, isNonDrinker, showsPregnancyMedicineLine, type AuditAnswers } from '@/logic/audit';
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { showsMoodCard, showsOtherDrugsLine } from '@/logic/safety';
import { formatClock, parseClock } from '@/logic/time';
import { haptics } from '@/lib/haptics';
import { getState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { programState } from '@/store/derived';
import { spacing, useColors, useTypography } from '@/theme';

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

/** 0.2 AUDIT-C, one question per screen. */
export function Audit({ onNext }: StepProps) {
  const a = day0.auditC;
  const c = useColors();
  const [q, setQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showPicture, setShowPicture] = useState(false);
  const [done, setDone] = useState(false);
  const question = a.questions[q];
  const picked = answers[q];
  const never = q === 0 && picked !== undefined && isNonDrinker(picked);

  if (done) {
    const band = auditBand(auditScore(answers as unknown as AuditAnswers));
    return (
      <StepLayout footer={<Button title={a.button} onPress={onNext} />} center>
        <Reply text={stripSources(a.bandReplies[band])} tone={band === 'high' ? 'win' : 'tint'} />
        <SourceLinks tags={sourcesOf(a.bandReplies[band])} />
      </StepLayout>
    );
  }

  return (
    <StepLayout
      key={q}
      footer={
        never ? (
          <Button title={a.neverButton} icon="share" variant="secondary" onPress={() => void Share.share({ message: env.shareUrl || 'LastSip' }).catch(() => undefined)} />
        ) : (
          <Button
            title={a.button}
            disabled={picked === undefined}
            onPress={() => {
              if (q < 2) {
                setQ(q + 1);
                return;
              }
              actions.saveAudit(answers as unknown as AuditAnswers);
              haptics.success();
              setDone(true);
            }}
          />
        )
      }
    >
      {q === 0 ? (
        <Txt variant="callout" tone="soft">
          {stripSources(a.intro)}
        </Txt>
      ) : null}
      <QuestionCount n={q + 1} of={3} />
      <Title>{question.text}</Title>
      {'helper' in question && question.helper ? (
        <Pressable onPress={() => setShowPicture((v) => !v)} accessibilityRole="button" accessibilityState={{ expanded: showPicture }}>
          <Card tone="win" style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' }}>
            <Icon name="glass" color={c.winIcon} />
            <View style={{ flex: 1, gap: spacing.xs }}>
              <Txt variant="label" style={{ color: c.onWinSoft }}>
                {question.helper}
              </Txt>
              {showPicture && 'picture' in question ? (
                <Txt variant="callout" style={{ color: c.onWinSoft }}>
                  {stripSources(question.picture)}
                </Txt>
              ) : null}
            </View>
          </Card>
        </Pressable>
      ) : null}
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
      {never ? <Reply text={a.neverReply} /> : null}
    </StepLayout>
  );
}

/** 0.3 Safety check: 9 yes or no questions, one per screen. */
export function Safety({ onNext }: StepProps) {
  const s = day0.safetyCheck;
  const [q, setQ] = useState(0);
  const [answers, setAnswers] = useState<(boolean | undefined)[]>([]);
  const answer = answers[q];
  const last = q === s.questions.length - 1;
  return (
    <StepLayout
      key={q}
      footer={
        <Button
          title={last ? s.lastButton : NEXT}
          disabled={answer === undefined}
          onPress={() => {
            if (!last) {
              setQ(q + 1);
              return;
            }
            actions.saveSafety(answers.map(Boolean));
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
      <QuestionCount n={q + 1} of={s.questions.length} />
      <Title>{s.questions[q]}</Title>
      <Segmented
        options={[
          { id: 'yes', label: s.yes },
          { id: 'no', label: s.no },
        ]}
        value={answer === undefined ? null : answer ? 'yes' : 'no'}
        onChange={(v) => setAnswers(Object.assign([...answers], { [q]: v === 'yes' }))}
      />
      {answer !== undefined ? (
        <Animated.View entering={FadeInDown.duration(220)}>
          <Reply text={answer ? s.replyYes : s.replyNo} />
        </Animated.View>
      ) : null}
    </StepLayout>
  );
}

/** 0.3b Your mood: the two PHQ-2 questions, then the mood card for a total of 3 or more. */
export function Mood({ onNext }: StepProps) {
  const m = day0.mood;
  const c = useColors();
  const [q, setQ] = useState(0);
  const [picks, setPicks] = useState<(number | undefined)[]>([]);
  const [card, setCard] = useState(false);
  const pick = picks[q];
  const last = q === m.questions.length - 1;

  if (card) {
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
        <Paragraphs lines={m.card.body} />
        <Card tone="sos" style={{ gap: spacing.sm }}>
          <Txt variant="bodyStrong" style={{ color: c.onSosSoft }}>
            {m.card.redBox}
          </Txt>
          <Button title={m.card.redButton} variant="sos" icon="phone" onPress={() => router.push('/crisis')} />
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
            actions.saveMood(picks[0]!, picks[1]!);
            if (showsMoodCard(picks[0]!, picks[1]!)) setCard(true);
            else onNext();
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
      <Pressable accessibilityRole="link" onPress={() => router.push('/crisis')} hitSlop={8} style={{ minHeight: 48, justifyContent: 'center' }}>
        <Txt variant="callout" tone="primary" style={{ textDecorationLine: 'underline' }}>
          {m.crisisLink}
        </Txt>
      </Pressable>
    </StepLayout>
  );
}

/** 0.4a Good news, or 0.4b See a doctor first. */
export function Result({ onNext }: StepProps) {
  const route = useApp((s) => s.route);
  const safety = useApp((s) => s.safety ?? []);
  const { routeKind, pregnancy = 'none' } = useApp(programState);
  const doctor = useApp((s) => s.doctor);
  const c = useColors();
  const { width, fontScale } = useWindowDimensions();
  const stack = width < 370 || fontScale > 1.3;
  const [later, setLater] = useState(false);

  if (route !== 'doctor') {
    const g = day0.safeToContinue;
    return (
      <StepLayout illustration="safe" footer={<Button title={g.button} onPress={onNext} />}>
        <Title>{g.title}</Title>
        <Paragraphs lines={g.body} />
      </StepLayout>
    );
  }

  const d = day0.seeDoctor;
  return (
    <StepLayout
      footer={
        <>
          {later || doctor.planConfirmedAt ? (
            <Button title={day0.safeToContinue.button} onPress={onNext} />
          ) : (
            <Button
              title={d.buttons.later}
              variant="secondary"
              onPress={() => {
                actions.doctorRemindLater();
                setLater(true);
              }}
            />
          )}
          <View style={{ flexDirection: stack ? 'column' : 'row', gap: spacing.sm }}>
            <Button size="md" style={stack ? undefined : { flex: 1 }} title={d.buttons.clinic} variant="secondary" onPress={() => router.push('/clinics')} />
            <Button size="md" style={stack ? undefined : { flex: 1 }} title={d.buttons.seen} variant={doctor.planConfirmedAt ? 'secondary' : 'primary'} onPress={() => router.push('/doctor')} />
          </View>
        </>
      }
    >
      <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: c.winSoft, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="heart" color={c.winIcon} size={28} />
      </View>
      <Title>{d.title}</Title>
      {pregnancy !== 'none' ? (
        <Card tone="win">
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {d.topLine[pregnancy]}
          </Txt>
        </Card>
      ) : null}
      {showsPregnancyMedicineLine(safety) ? (
        <Card tone="win">
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {d.q8Line}
          </Txt>
        </Card>
      ) : null}
      {showsOtherDrugsLine(safety) ? (
        <Card tone="win">
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {d.q9Line}
          </Txt>
        </Card>
      ) : null}
      <Paragraphs lines={pregnancy === 'pregnant_stop_now' ? [d.bodyPregnantStopNow] : routeKind === 'other' ? [d.bodyOther] : d.body} variant="body" />
      <Card style={{ gap: spacing.sm }}>
        <Txt variant="heading">{d.planIntro}</Txt>
        {d.plan.map((planText, i) => {
          const p = i === 0 && pregnancy !== 'none' ? d.planItem1[pregnancy] : planText;
          return (
          <View key={p} style={{ flexDirection: 'row', gap: spacing.sm }}>
            <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: c.primaryTint, alignItems: 'center', justifyContent: 'center' }}>
              <Txt variant="label" style={{ color: c.onPrimaryTint }}>
                {i + 1}
              </Txt>
            </View>
            <Txt variant="callout" style={{ flex: 1 }}>
              {p}
            </Txt>
          </View>
        );
        })}
      </Card>
      <Txt variant="bodyStrong" tone="primary">
        {d.closedLine}
      </Txt>
      {later ? <Reply text={pregnancy === 'pregnant_dependent' ? d.laterReplyPregnantDependent : d.laterReply} /> : null}
      {doctor.planConfirmedAt ? <Reply tone="win" text={d.confirm.afterYes} /> : null}
    </StepLayout>
  );
}

/** 0.5 Your why. Also used from Profile ("My reasons", Edit). */
export function Why({ onNext }: StepProps) {
  const w = day0.yourWhy;
  const saved = getState().reasons;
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
      <Txt variant="bodyLarge">{w.question}</Txt>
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

/** 0.6 Your numbers. Also used from Profile ("My numbers", Edit). */
export function NumbersForm({ onNext }: StepProps) {
  const n = day0.yourNumbers;
  const saved = getState().numbers;
  const region = currentRegion();
  const [dpw, setDpw] = useState(saved?.drinksPerWeek ?? 14);
  const [cost, setCost] = useState(saved ? String(saved.costPerDrink) : '');
  const [drinking, setDrinking] = useState(clockDate(saved?.drinkingTime, 19 * 60));
  const [wake, setWake] = useState(clockDate(saved?.wakeTime, 7 * 60));
  const [bed, setBed] = useState(clockDate(saved?.bedTime, 23 * 60));
  const [done, setDone] = useState(false);
  const edit = <T,>(update: (value: T) => void) => (value: T) => {
    setDone(false);
    update(value);
  };
  const costNum = Number(cost.replace(',', '.'));
  const costNote = cost.trim() !== '' && (!Number.isFinite(costNum) || costNum < 0) ? n.fields.costPerDrink.helper : null;
  const valid = dpw > 0 && dpw < 500 && cost.trim() !== '' && !costNote;
  const hm = (d: Date) => formatClock(d.getHours() * 60 + d.getMinutes());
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
              actions.setNumbers({ drinksPerWeek: dpw, costPerDrink: costNum, drinkingTime: hm(drinking), wakeTime: hm(wake), bedTime: hm(bed) });
              haptics.success();
              setDone(true);
            }}
          />
        )
      }
    >
      <Title>{n.title}</Title>
      <Txt variant="callout" tone="soft">
        {n.intro}
      </Txt>
      <Stepper label={n.fields.drinksPerWeek.label} helper={n.fields.drinksPerWeek.helper} value={dpw} onChange={edit(setDpw)} min={1} max={300} />
      <Field
        label={n.fields.costPerDrink.label}
        helper={n.fields.costPerDrink.helper}
        value={cost}
        onChangeText={edit(setCost)}
        keyboardType="decimal-pad"
        prefix={region.currency}
        note={costNote}
        placeholder="0"
      />
      <PickerField label={n.fields.drinkingTime.label} helper={n.fields.drinkingTime.helper} mode="time" value={drinking} display={timeLabel(drinking)} onChange={edit(setDrinking)} icon="glass" />
      <PickerField label={n.fields.wakeTime.label} helper={n.fields.wakeTime.helper} mode="time" value={wake} display={timeLabel(wake)} onChange={edit(setWake)} icon="bulb" />
      <PickerField label={n.fields.bedTime.label} helper={n.fields.bedTime.helper} mode="time" value={bed} display={timeLabel(bed)} onChange={edit(setBed)} icon="moon" />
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
