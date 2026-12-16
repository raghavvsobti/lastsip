import DateTimePicker from '@react-native-community/datetimepicker';
import * as Contacts from 'expo-contacts';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Share, View } from 'react-native';

import { Button } from '@/components/button';
import { Paragraphs, SourceLinks } from '@/components/copy-text';
import { Card } from '@/components/card';
import { Choice, Field, Reply } from '@/components/controls';
import { Title, Txt } from '@/components/text';
import { env } from '@/config/env';
import { day0 } from '@/content';
import { pending } from '@/content/app-strings';
import { auditBand, auditScore, isNonDrinker, showsPregnancyMedicineLine, type AuditAnswers } from '@/logic/audit';
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { formatClock, parseClock } from '@/logic/time';
import { getState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { spacing, useColors } from '@/theme';

import type { StepProps } from './types';

export function Welcome({ onNext }: StepProps) {
  const w = day0.welcome;
  return (
    <View style={{ gap: spacing.md }}>
      <Title>{w.title}</Title>
      <Paragraphs lines={w.body} />
      <Txt variant="caption" tone="muted">
        {w.smallPrint}
      </Txt>
      <Button title={w.button} onPress={onNext} />
    </View>
  );
}

/** 0.2 AUDIT-C, one question per screen. */
export function Audit({ onNext }: StepProps) {
  const a = day0.auditC;
  const [q, setQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showPicture, setShowPicture] = useState(false);
  const [done, setDone] = useState(false);
  const question = a.questions[q];
  const picked = answers[q];
  const never = q === 0 && picked !== undefined && isNonDrinker(picked);

  const score = done ? auditScore(answers as unknown as AuditAnswers) : 0;
  const band = done ? auditBand(score) : null;

  if (done && band) {
    return (
      <View style={{ gap: spacing.md }}>
        <Reply text={stripSources(a.bandReplies[band])} />
        <SourceLinks tags={sourcesOf(a.bandReplies[band])} />
        <Button title={a.button} onPress={onNext} />
      </View>
    );
  }

  return (
    <View style={{ gap: spacing.md }}>
      {q === 0 ? <Paragraphs lines={[a.intro]} variant="callout" /> : null}
      <Txt variant="caption" tone="muted">{`${q + 1} / 3`}</Txt>
      <Title>{question.text}</Title>
      {'helper' in question && question.helper ? (
        <Pressable onPress={() => setShowPicture((v) => !v)} accessibilityRole="button" accessibilityState={{ expanded: showPicture }}>
          <Card tone="tint">
            <Txt variant="callout">{question.helper}</Txt>
            {showPicture && 'picture' in question ? <Txt variant="bodyStrong">{stripSources(question.picture)}</Txt> : null}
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
      {never ? (
        <>
          <Reply text={a.neverReply} />
          <Button
            title={a.neverButton}
            icon="share"
            variant="secondary"
            onPress={() => void Share.share({ message: env.shareUrl || 'LastSip' })}
          />
        </>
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
            setDone(true);
          }}
        />
      )}
    </View>
  );
}

/** 0.3 Safety check: 7 yes or no questions, one per screen. */
export function Safety({ onNext }: StepProps) {
  const s = day0.safetyCheck;
  const [q, setQ] = useState(0);
  const [answers, setAnswers] = useState<(boolean | undefined)[]>([]);
  const answer = answers[q];
  const last = q === s.questions.length - 1;
  return (
    <View style={{ gap: spacing.md }}>
      {q === 0 ? <Txt variant="callout">{s.intro}</Txt> : null}
      <Txt variant="caption" tone="muted">{`${q + 1} / 7`}</Txt>
      <Title>{s.questions[q]}</Title>
      <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
        <Choice label={s.yes} selected={answer === true} onPress={() => setAnswers(Object.assign([...answers], { [q]: true }))} />
        <Choice label={s.no} selected={answer === false} onPress={() => setAnswers(Object.assign([...answers], { [q]: false }))} />
      </View>
      {answer !== undefined ? <Reply text={answer ? s.replyYes : s.replyNo} /> : null}
      <Button
        title={last ? s.lastButton : day0.auditC.button}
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
    </View>
  );
}

/** 0.4a Good news, or 0.4b See a doctor first. */
export function Result({ onNext }: StepProps) {
  const route = useApp((s) => s.route);
  const safety = useApp((s) => s.safety ?? []);
  const doctor = useApp((s) => s.doctor);
  const c = useColors();
  const [later, setLater] = useState(false);

  if (route !== 'doctor') {
    const g = day0.safeToContinue;
    return (
      <View style={{ gap: spacing.md }}>
        <Title>{g.title}</Title>
        <Paragraphs lines={g.body} />
        <Button title={g.button} onPress={onNext} />
      </View>
    );
  }

  const d = day0.seeDoctor;
  return (
    <View style={{ gap: spacing.md }}>
      <Title>{d.title}</Title>
      {showsPregnancyMedicineLine(safety) ? (
        <Card tone="win">
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {d.q7Line}
          </Txt>
        </Card>
      ) : null}
      <Paragraphs lines={d.body} />
      <Txt variant="bodyStrong">{d.planIntro}</Txt>
      <Paragraphs lines={d.plan} numbered />
      <Card tone="tint">
        <Txt variant="bodyStrong" style={{ color: c.onPrimaryTint }}>
          {d.closedLine}
        </Txt>
      </Card>
      {later ? <Reply text={d.laterReply} /> : null}
      {doctor.planConfirmedAt ? <Reply text={d.confirm.afterYes} /> : null}
      <View style={{ gap: spacing.sm }}>
        <Button title={d.buttons.clinic} variant="secondary" onPress={() => router.push('/clinics')} />
        <Button title={d.buttons.seen} variant="secondary" onPress={() => router.push('/doctor')} />
        {later || doctor.planConfirmedAt ? (
          <Button title={day0.safeToContinue.button} onPress={onNext} />
        ) : (
          <Button
            title={d.buttons.later}
            onPress={() => {
              actions.doctorRemindLater();
              setLater(true);
            }}
          />
        )}
      </View>
    </View>
  );
}

/** 0.5 Your why. Also used from Profile ("My reasons", Edit). */
export function Why({ onNext }: StepProps) {
  const w = day0.yourWhy;
  const saved = getState().reasons;
  const [r, setR] = useState<string[]>([saved[0] ?? '', saved[1] ?? '', saved[2] ?? '']);
  const [done, setDone] = useState(false);
  return (
    <View style={{ gap: spacing.md }}>
      <Title>{w.title}</Title>
      <Txt variant="bodyLarge">{w.question}</Txt>
      <Txt variant="callout" tone="soft">
        {w.helper}
      </Txt>
      {w.boxes.map((label, i) => (
        <Field key={label} label={label} value={r[i]} onChangeText={(t) => setR(Object.assign([...r], { [i]: t }))} maxLength={80} />
      ))}
      <Txt variant="callout" tone="soft">
        {w.below}
      </Txt>
      {done ? (
        <>
          <Reply text={w.reply} tone="win" />
          <Button title={day0.auditC.button} onPress={onNext} />
        </>
      ) : (
        <Button
          title={w.button}
          disabled={!r[0].trim()}
          onPress={() => {
            actions.setReasons(r);
            setDone(true);
          }}
        />
      )}
    </View>
  );
}

function TimeField({ label, helper, value, onChange }: { label: string; helper: string; value: string; onChange: (v: string) => void }) {
  const c = useColors();
  const [open, setOpen] = useState(false);
  const minutes = parseClock(value) ?? 19 * 60;
  const date = new Date();
  date.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
  return (
    <View style={{ gap: spacing.xs }}>
      <Txt variant="label">{label}</Txt>
      <Txt variant="caption" tone="soft">
        {helper}
      </Txt>
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`${label} ${value}`}
        style={{ minHeight: 52, borderRadius: 16, borderWidth: 1.5, borderColor: c.border, backgroundColor: c.surface, justifyContent: 'center', paddingHorizontal: spacing.md }}
      >
        <Txt variant="bodyStrong" style={{ fontVariant: ['tabular-nums'] }}>
          {value || pending.validation.time}
        </Txt>
      </Pressable>
      {open ? (
        <DateTimePicker
          value={date}
          mode="time"
          display={process.env.EXPO_OS === 'ios' ? 'spinner' : 'default'}
          onChange={(e, d) => {
            if (process.env.EXPO_OS !== 'ios') setOpen(false);
            if (e.type === 'set' && d) onChange(formatClock(d.getHours() * 60 + d.getMinutes()));
            if (e.type === 'dismissed') setOpen(false);
          }}
        />
      ) : null}
      {open && process.env.EXPO_OS === 'ios' ? <Button title={day0.auditC.button} variant="secondary" onPress={() => setOpen(false)} /> : null}
    </View>
  );
}

/** 0.6 Your numbers. Also used from Profile ("My numbers", Edit). */
export function NumbersForm({ onNext }: StepProps) {
  const n = day0.yourNumbers;
  const saved = getState().numbers;
  const [dpw, setDpw] = useState(saved ? String(saved.drinksPerWeek) : '');
  const [cost, setCost] = useState(saved ? String(saved.costPerDrink) : '');
  const [drinkingTime, setDrinkingTime] = useState(saved?.drinkingTime ?? '19:00');
  const [wakeTime, setWakeTime] = useState(saved?.wakeTime ?? '07:00');
  const [bedTime, setBedTime] = useState(saved?.bedTime ?? '23:00');
  const [done, setDone] = useState(false);
  const num = (v: string) => Number(v.replace(',', '.'));
  const valid = num(dpw) > 0 && num(dpw) < 500 && num(cost) >= 0 && cost.trim() !== '' && !Number.isNaN(num(cost));
  return (
    <View style={{ gap: spacing.md }}>
      <Title>{n.title}</Title>
      <Txt variant="callout" tone="soft">
        {n.intro}
      </Txt>
      <Field label={n.fields.drinksPerWeek.label} helper={n.fields.drinksPerWeek.helper} value={dpw} onChangeText={setDpw} keyboardType="number-pad" />
      <Field label={n.fields.costPerDrink.label} helper={n.fields.costPerDrink.helper} value={cost} onChangeText={setCost} keyboardType="decimal-pad" />
      <TimeField label={n.fields.drinkingTime.label} helper={n.fields.drinkingTime.helper} value={drinkingTime} onChange={setDrinkingTime} />
      <TimeField label={n.fields.wakeTime.label} helper={n.fields.wakeTime.helper} value={wakeTime} onChange={setWakeTime} />
      <TimeField label={n.fields.bedTime.label} helper={n.fields.bedTime.helper} value={bedTime} onChange={setBedTime} />
      {done ? (
        <>
          <Reply text={n.reply} />
          <Button title={day0.auditC.button} onPress={onNext} />
        </>
      ) : (
        <Button
          title={n.button}
          disabled={!valid}
          onPress={() => {
            actions.setNumbers({ drinksPerWeek: num(dpw), costPerDrink: num(cost), drinkingTime, wakeTime, bedTime });
            setDone(true);
          }}
        />
      )}
    </View>
  );
}

/** 0.6b Add an emergency contact. Also used from Profile and the Emergency screen. */
export function ContactForm({ onNext }: StepProps) {
  const e = day0.emergencyContact;
  const saved = getState().contact;
  const [name, setName] = useState(saved?.name ?? '');
  const [phone, setPhone] = useState(saved?.phone ?? '');
  const [reply, setReply] = useState<string | null>(null);

  const pick = async () => {
    const result = await Contacts.presentContactPickerAsync();
    if (!result) return;
    setName(result.name ?? '');
    setPhone(result.phoneNumbers?.[0]?.number ?? '');
  };

  return (
    <View style={{ gap: spacing.md }}>
      <Title>{e.title}</Title>
      <Txt variant="bodyLarge">{e.body}</Txt>
      <Button title={e.buttons.contacts} icon="user" variant="secondary" onPress={() => void pick()} />
      <Field label={e.fields.name} value={name} onChangeText={setName} autoComplete="name" />
      <Field label={e.fields.phone} value={phone} onChangeText={setPhone} keyboardType="phone-pad" autoComplete="tel" />
      {reply ? (
        <>
          <Reply text={reply} />
          <Button title={day0.auditC.button} onPress={onNext} />
        </>
      ) : (
        <>
          <Button
            title={e.buttons.save}
            disabled={!name.trim() || phone.replace(/\D/g, '').length < 3}
            onPress={() => {
              actions.setContact({ name: name.trim(), phone: phone.trim() });
              setReply(fill(e.replySaved, { 'contact name': name.trim() }));
            }}
          />
          <Button title={e.buttons.skip} variant="ghost" onPress={() => setReply(e.replySkip)} />
        </>
      )}
    </View>
  );
}
