import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { BreathingCircle } from '@/components/breathing';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Paragraphs, SourceLinks } from '@/components/copy-text';
import { CelebrationMoment } from '@/components/celebration';
import { Chips, Choice, Field, Reply, Segmented, type InputRef } from '@/components/controls';
import { StepLayout } from '@/components/step-layout';
import { ScriptRecorder } from '@/components/recorder';
import { ShareCard } from '@/components/share-card';
import { Title, Txt } from '@/components/text';
import { VideoExercise } from '@/components/video-exercise';
import { day0, days, exercises } from '@/content';
import type { VideoId } from '@/content/generated-modules';
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { daysPerYear, exampleTotal, hoursPerYear, moneyInTenYears, moneyPerYear } from '@/logic/money';
import { getState, setState, useApp } from '@/store';
import { money } from '@/store/derived';
import { currentRegion } from '@/config/countries';
import { haptics } from '@/lib/haptics';
import { shadows, spacing, useColors, useTypography } from '@/theme';

import { diaryDrinks, showsDiaryLine } from '@/logic/exercises';

import { TaskCard } from '../exercises/common';
import { QuestionCount } from './day0-steps';

import type { StepProps } from './types';

export function VideoStep({ step, onNext }: StepProps) {
  const reasons = useApp((s) => s.reasons);
  const noLine = useApp((s) => s.noLine ?? days.day5.sayNo.lines[0]);
  const noDrink = useApp((s) => s.day7?.noDrink ?? false);
  const recordingUri = useApp((s) => (s.voice === 'mine' ? s.recordingUri : undefined));
  const id = (step.ref === 'lastSip' && noDrink ? 'lastSipNoDrink' : step.ref) as VideoId;
  return (
    <StepLayout footer={<Button title={days.VIDEO_DONE} onPress={onNext} />}>
      <VideoExercise
        id={id}
        vars={{ 'reason 1': reasons[0], 'reason 2': reasons[1], 'reason 3': reasons[2], 'my no line': noLine }}
        ownRecordingUri={id === 'yourScript' ? recordingUri : undefined}
        onDone={onNext}
        hideDone
      />
    </StepLayout>
  );
}

const CARD_SETS = {
  liar: days.day1.liar,
  push: days.day5.push,
  sleep: days.day6.sleep,
} as const;

const CARD_ART = { liar: 'myth', push: 'getReady', sleep: 'myth' } as const;

/** Read cards, one per screen. */
export function Cards({ step, onNext }: StepProps) {
  const set = CARD_SETS[step.ref as keyof typeof CARD_SETS];
  const c = useColors();
  const [page, setPage] = useState(0);
  const last = page === set.cards.length - 1;
  const card = set.cards[page];
  return (
    <StepLayout
      key={page}
      illustration={page === 0 ? CARD_ART[step.ref as keyof typeof CARD_ART] : undefined}
      footer={<Button title={last ? set.button : day0.auditC.button} onPress={() => (last ? onNext() : setPage(page + 1))} />}
    >
      <View style={{ flexDirection: 'row', gap: 6 }} accessible accessibilityRole="progressbar" accessibilityLabel={card.title} accessibilityValue={{ min: 1, now: page + 1, max: set.cards.length }}>
        {set.cards.map((x, i) => (
          <View key={x.title} style={{ width: i === page ? 20 : 8, height: 8, borderRadius: 4, backgroundColor: i === page ? c.primary : c.surfaceSunk }} />
        ))}
      </View>
      <Title>{card.title}</Title>
      <Paragraphs lines={card.body} numbered={'numbered' in card && card.numbered} />
      {'tags' in card && card.tags ? <SourceLinks tags={card.tags} /> : null}
    </StepLayout>
  );
}

/** 1.2 My triggers (chips plus a text box). */
export function Triggers({ onNext }: StepProps) {
  const t = days.day1.triggers;
  const [picked, setPicked] = useState<string[]>(getState().triggers.filter((x) => (t.options as readonly string[]).includes(x)));
  const [other, setOther] = useState('');
  const [done, setDone] = useState(false);
  const otherOn = picked.includes(t.other);
  const toggle = (o: string) => {
    setDone(false);
    setPicked((p) => (p.includes(o) ? p.filter((x) => x !== o) : [...p, o]));
  };
  return (
    <StepLayout
      footer={
        done ? (
          <Button title={day0.auditC.button} onPress={onNext} />
        ) : (
          <Button
            title={t.button}
            disabled={!picked.filter((p) => p !== t.other).length && !(otherOn && other.trim())}
            onPress={() => {
              const chosen = picked.filter((p) => p !== t.other);
              setState((s) => ({ triggers: [...new Set([...s.triggers, ...chosen, ...(otherOn && other.trim() ? [other.trim()] : [])])] }));
              haptics.success();
              setDone(true);
            }}
          />
        )
      }
    >
      <Title>{t.title}</Title>
      <Txt variant="bodyLarge">{t.question}</Txt>
      <Chips options={[...t.options, t.other]} selected={picked} onToggle={toggle} />
      {otherOn ? <Field placeholder={t.otherPlaceholder} value={other} onChangeText={(value) => { setDone(false); setOther(value); }} maxLength={80} autoFocus /> : null}
      {done ? <Reply text={t.reply} /> : null}
    </StepLayout>
  );
}

/** 2.1 True or false? One myth per screen. */
export function Myths({ onNext }: StepProps) {
  const m = days.day2.myths;
  const c = useColors();
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<'true' | 'false' | null>(null);
  const [closing, setClosing] = useState(false);
  if (closing) {
    return (
      <StepLayout illustration="safe" footer={<Button title={m.button} onPress={onNext} />}>
        <Reply text={m.closing} tone="win" />
      </StepLayout>
    );
  }
  const item = m.items[i];
  const reply = pick === 'true' ? item.replyTrue : pick === 'false' ? item.replyFalse : null;
  return (
    <StepLayout
      key={i}
      illustration={i === 0 ? 'myth' : undefined}
      footer={
        <Button
          title={day0.auditC.button}
          disabled={!reply}
          onPress={() => {
            setPick(null);
            if (i < m.items.length - 1) setI(i + 1);
            else setClosing(true);
          }}
        />
      }
    >
      {i === 0 ? (
        <Txt variant="callout" tone="soft">
          {m.intro}
        </Txt>
      ) : null}
      <QuestionCount n={i + 1} of={m.items.length} />
      <Card style={{ padding: spacing.lg }}>
        <Txt variant="title" style={{ fontSize: 26, lineHeight: 32 }}>{`"${item.myth}"`}</Txt>
      </Card>
      <Segmented
        options={[
          { id: 'true', label: m.options.true },
          { id: 'false', label: m.options.false },
        ]}
        value={pick}
        onChange={setPick}
      />
      {reply ? (
        <Animated.View entering={FadeInDown.duration(220)} style={{ gap: spacing.sm }}>
          <Txt variant="heading" style={{ color: c.primary }}>
            {'answerLine' in item ? item.answerLine : item.answer}
          </Txt>
          <Reply text={stripSources(reply)} />
          <SourceLinks tags={sourcesOf(reply)} />
        </Animated.View>
      ) : null}
    </StepLayout>
  );
}

/** 3.2 Fact cards: one number, one line, a source link. */
export function Facts({ onNext }: StepProps) {
  const f = days.day3.facts;
  const c = useColors();
  return (
    <StepLayout illustration="today" footer={<Button title={f.button} onPress={onNext} />}>
      <Txt variant="bodyLarge">{f.intro}</Txt>
      {f.cards.map((card, i) => (
        <View key={card.big} style={{ flexDirection: 'row', gap: spacing.md }}>
          <View style={{ alignItems: 'center' }}>
            <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: i < 4 ? c.primary : c.win, marginTop: 6 }} />
            {i < f.cards.length - 1 ? <View style={{ flex: 1, width: 2, backgroundColor: c.border, marginTop: 4 }} /> : null}
          </View>
          <View style={{ flex: 1, gap: 4, paddingBottom: spacing.md }}>
            <Txt variant="heading" style={{ color: i < 4 ? c.primary : c.winIcon }}>
              {card.big}
            </Txt>
            <Txt variant="body">{card.line}</Txt>
            <SourceLinks tags={card.tags} />
          </View>
        </View>
      ))}
    </StepLayout>
  );
}

/** 3.3 What worries me most. */
export function Worry({ onNext }: StepProps) {
  const w = days.day3.worry;
  const [text, setText] = useState(getState().worry ?? '');
  const [done, setDone] = useState(false);
  return (
    <StepLayout
      footer={
        done ? (
          <Button title={day0.auditC.button} onPress={onNext} />
        ) : (
          <Button
            title={w.button}
            disabled={!text.trim()}
            onPress={() => {
              setState({ worry: text.trim() });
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
      <Field multiline placeholder={w.placeholder} value={text} onChangeText={(value) => { setDone(false); setText(value); }} maxLength={500} />
      {done ? <Reply text={w.reply} tone="win" /> : null}
    </StepLayout>
  );
}

function Big({ value, label, tone = 'default' }: { value: string; label: string; tone?: 'default' | 'win' }) {
  const c = useColors();
  return (
    <Card tone={tone === 'win' ? 'win' : 'surface'} style={{ gap: 2, padding: spacing.lg }}>
      <Txt variant="bigNumber" style={{ color: tone === 'win' ? c.onWinSoft : c.text }} adjustsFontSizeToFit numberOfLines={1}>
        {value}
      </Txt>
      <Txt variant="callout" style={{ color: tone === 'win' ? c.onWinSoft : c.textSoft }}>
        {label}
      </Txt>
    </Card>
  );
}

/** 4.1 What alcohol costs you. */
export function Calculator({ onNext }: StepProps) {
  const k = days.day4.calculator;
  const numbers = useApp((s) => s.numbers);
  const hangover = useApp((s) => s.hangoverAnswer);
  const region = currentRegion();
  const dpw = numbers?.drinksPerWeek ?? 0;
  const cost = numbers?.costPerDrink ?? 0;
  const hours = Math.round(hoursPerYear(dpw, hangover));
  const diary = useApp((s) => s.diary);
  return (
    <StepLayout illustration="money" footer={<Button title={k.button} onPress={onNext} />}>
      <Title>{k.title}</Title>
      <Txt variant="callout" tone="soft">
        {k.intro}
      </Txt>
      <Big tone="win" value={money(moneyPerYear(dpw, cost))} label={k.perYearLabel} />
      {showsDiaryLine(diary) ? (
        <Txt variant="callout" tone="soft">
          {fill(exercises.home.diaryLine, { 'diary drinks': diaryDrinks(diary), 'drinks per week': dpw })}
        </Txt>
      ) : null}
      <Big value={money(moneyInTenYears(dpw, cost))} label={k.tenYearsLabel} />
      <Txt variant="label">{k.hangoverQuestion}</Txt>
      <Chips
        options={k.hangoverOptions}
        selected={hangover === undefined ? [] : [k.hangoverOptions[hangover]]}
        onToggle={(o) => setState({ hangoverAnswer: (k.hangoverOptions as readonly string[]).indexOf(o) })}
      />
      {/* "Show 'about' before the number": the label says "about [days per year] full days". */}
      <Big value={`${hours}`} label={fill(k.hoursLabel, { 'days per year': daysPerYear(hours) })} />
      <Txt variant="caption" tone="soft">
        {fill(k.example, { 'example price': money(region.examplePrice), 'example total': money(exampleTotal(region.examplePrice)) })}
      </Txt>
      <Reply text={k.reply} tone="win" />
    </StepLayout>
  );
}

/** 4.2 What I will do with this money. */
export function Goal({ onNext }: StepProps) {
  const g = days.day4.goal;
  const saved = getState().goal;
  const region = currentRegion();
  const priceRef = useRef<InputRef>(null);
  const [text, setText] = useState(saved?.text ?? '');
  const [price, setPrice] = useState(saved?.price ? String(saved.price) : '');
  const [done, setDone] = useState(false);
  return (
    <StepLayout
      footer={
        done ? (
          <Button title={day0.auditC.button} onPress={onNext} />
        ) : (
          <Button
            title={g.button}
            disabled={!text.trim()}
            onPress={() => {
              const p = Number(price.replace(',', '.'));
              setState({ goal: { text: text.trim(), price: Number.isFinite(p) && p > 0 ? p : undefined } });
              haptics.success();
              setDone(true);
            }}
          />
        )
      }
    >
      <Title>{g.title}</Title>
      <Txt variant="bodyLarge">{g.question}</Txt>
      <Field placeholder={g.placeholder} value={text} onChangeText={(value) => { setDone(false); setText(value); }} maxLength={80} returnKeyType="next" submitBehavior="submit" onSubmitEditing={() => priceRef.current?.focus()} />
      <Field ref={priceRef} returnKeyType="done" label={g.priceLabel} value={price} onChangeText={(value) => { setDone(false); setPrice(value); }} keyboardType="decimal-pad" prefix={region.currency} placeholder="0" />
      {done ? <Reply text={g.reply} tone="win" /> : null}
    </StepLayout>
  );
}

/** 5.2 Ways to say no: swipe cards, pick one, say it three times. */
export function SayNo({ onNext }: StepProps) {
  const { radius } = useTypography();
  const s = days.day5.sayNo;
  const c = useColors();
  const { width } = useWindowDimensions();
  const [picked, setPicked] = useState<string | null>(null);
  const [said, setSaid] = useState(false);
  const gutter = width < 370 ? spacing.md : spacing.lg;
  const cardWidth = Math.max(160, Math.min(width - gutter * 2 - 32, 320));
  return (
    <StepLayout
      footer={
        said ? (
          <Button title={day0.auditC.button} onPress={onNext} />
        ) : picked ? (
          <Button title={s.saidButton} onPress={() => { haptics.success(); setSaid(true); }} />
        ) : null
      }
    >
      <Txt variant="callout" tone="soft">
        {s.intro}
      </Txt>
      <ScrollView
        horizontal
        snapToInterval={cardWidth + spacing.sm}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -gutter }}
        contentContainerStyle={{ paddingHorizontal: gutter, gap: spacing.sm }}
      >
        {s.lines.map((line) => {
          const on = picked === line;
          return (
            <View
              key={line}
              style={{
                width: cardWidth,
                minHeight: 220,
                borderRadius: radius.xl,
                padding: spacing.lg,
                justifyContent: 'space-between',
                backgroundColor: on ? c.hero : c.surface,
                boxShadow: shadows.raised,
              }}
            >
              <Txt variant="title" style={{ color: on ? c.onHero : c.text, fontSize: 26, lineHeight: 32 }}>{`"${line}"`}</Txt>
              <Button
                size="md"
                title={s.pick}
                accessibilityLabel={`${s.pick}. ${line}`}
                variant={on ? 'secondary' : 'primary'}
                icon={on ? 'check' : undefined}
                onPress={() => {
                  setPicked(line);
                  setSaid(false);
                  setState({ noLine: line });
                }}
              />
            </View>
          );
        })}
      </ScrollView>
      {picked && !said ? <Reply text={s.afterPick} /> : null}
      {said ? <Reply text={s.reply} tone="win" /> : null}
    </StepLayout>
  );
}

/** 5.3 What would you do? One situation per screen. */
export function Situations({ onNext }: StepProps) {
  const q = days.day5.situations;
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);
  if (closing) {
    return (
      <StepLayout illustration="safe" footer={<Button title={q.button} onPress={onNext} />}>
        <Reply text={q.closing} tone="win" />
      </StepLayout>
    );
  }
  const item = q.items[i];
  return (
    <StepLayout
      key={i}
      footer={
        <Button
          title={day0.auditC.button}
          disabled={pick === null}
          onPress={() => {
            setPick(null);
            if (i < q.items.length - 1) setI(i + 1);
            else setClosing(true);
          }}
        />
      }
    >
      {i === 0 ? (
        <Txt variant="callout" tone="soft">
          {q.intro}
        </Txt>
      ) : null}
      <QuestionCount n={i + 1} of={q.items.length} />
      <Title>{item.situation}</Title>
      <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
        {item.options.map((o, k) => (
          <Choice key={o} label={o} selected={pick === k} tone={pick === k && k === item.best ? 'correct' : 'default'} onPress={() => setPick(k)} />
        ))}
      </View>
      {pick !== null ? (
        <Animated.View entering={FadeInDown.duration(220)}>
          <Reply text={item.replies[pick]} tone={pick === item.best ? 'win' : 'tint'} />
        </Animated.View>
      ) : null}
    </StepLayout>
  );
}

/** 6.2 Tool: 5-5-5 breathing. Also the Tools tab and SOS. */
export function BreathingTool({ onDone, showIntro = true }: { onDone: () => void; showIntro?: boolean }) {
  const b = days.day6.breathing;
  const [run, setRun] = useState(0);
  const [state, setRunState] = useState<'idle' | 'running' | 'done'>(showIntro ? 'idle' : 'running');
  return (
    <View style={{ gap: spacing.lg }}>
      {showIntro ? <Title>{b.title}</Title> : null}
      {state === 'idle' ? <Txt variant="bodyLarge">{b.intro}</Txt> : null}
      {state !== 'done' ? <BreathingCircle key={run} running={state === 'running'} onFinish={() => { haptics.success(); setRunState('done'); }} /> : null}
      {state === 'running' && run === 0 ? (
        <Txt variant="callout" tone="soft" style={{ textAlign: 'center' }}>
          {b.voice}
        </Txt>
      ) : null}
      {state === 'idle' ? <Button title={b.start} onPress={() => setRunState('running')} /> : null}
      {state === 'done' ? (
        <>
          <Reply text={b.after} tone="win" />
          <Button title={b.done} onPress={onDone} />
          <Button
            title={b.again}
            variant="secondary"
            onPress={() => {
              setRun(run + 1);
              setRunState('running');
            }}
          />
        </>
      ) : null}
    </View>
  );
}

export function Breathing({ onNext }: StepProps) {
  return (
    <StepLayout>
      <BreathingTool onDone={onNext} />
    </StepLayout>
  );
}

export function Record({ onNext }: StepProps) {
  return (
    <StepLayout>
      <Title>{days.day6.record.title}</Title>
      <ScriptRecorder onFinished={onNext} />
    </StepLayout>
  );
}

const COMPLETE = {
  1: days.day1.complete,
  2: days.day2.complete,
  3: days.day3.complete,
  4: days.day4.complete,
  5: days.day5.complete,
  6: days.day6.complete,
} as const;

/** Day complete: a dawn glow with the medal, the message, share. */
/** "Find a clinic near me" on every day-complete screen when 0.5e "Help from a doctor" is ticked. */
function DoctorChipLink() {
  const doctor = useApp((s) => s.readiness.helpChips.includes('doctor'));
  if (!doctor) return null;
  return <Button title={exercises.diary.d5.buttons.clinic} variant="ghost" icon="shield" onPress={() => router.push('/clinics')} />;
}

export function DayComplete({ day, onExit }: StepProps) {
  const route = useApp((s) => s.route);
  const lowWorry = useApp((s) => s.worries.includes(exercises.beliefTest.worries.chips[6]));
  const c = useColors();
  useEffect(() => {
    haptics.success();
  }, []);
  if (day === 0) {
    return (
      <StepLayout footer={<Button title={day0.day0Complete.button} onPress={onExit} />}>
        <CelebrationMoment />
        <TaskCard day={0} />
        <Txt variant="title" style={{ textAlign: 'center' }}>
          {day0.day0Complete.message.split('. ')[0] + '.'}
        </Txt>
        <Txt variant="bodyLarge" tone="soft" style={{ textAlign: 'center' }}>
          {day0.day0Complete.message.split('. ').slice(1).join('. ')}
        </Txt>
        <DoctorChipLink />
      </StepLayout>
    );
  }
  const d = COMPLETE[day as keyof typeof COMPLETE];
  return (
    <StepLayout footer={<Button title={day0.day0Complete.button} variant="secondary" onPress={() => router.replace('/')} />}>
      <CelebrationMoment label={d.badge} />
      <Txt variant="bodyLarge" style={{ textAlign: 'center' }}>
        {d.message}
      </Txt>
      {day === 6 && route === 'doctor' ? (
        <Card tone="win">
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {days.day6.complete.doctorLine}
          </Txt>
        </Card>
      ) : null}
      <TaskCard day={day as 1 | 2 | 3 | 4 | 5 | 6} />
      {day === 2 && lowWorry ? (
        <Card tone="tint">
          <Txt variant="bodyStrong" style={{ color: c.onPrimaryTint }}>
            {exercises.beliefTest.worries.doctorLine}
          </Txt>
        </Card>
      ) : null}
      <DoctorChipLink />
      <ShareCard text={d.shareText} badge={d.badge} />
    </StepLayout>
  );
}
