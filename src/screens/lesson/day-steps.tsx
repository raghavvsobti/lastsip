import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';

import { BreathingCircle } from '@/components/breathing';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Paragraphs, SourceLinks } from '@/components/copy-text';
import { Choice, Field, Reply } from '@/components/controls';
import { ScriptRecorder } from '@/components/recorder';
import { ShareCard } from '@/components/share-card';
import { Title, Txt } from '@/components/text';
import { VideoExercise } from '@/components/video-exercise';
import { day0, days } from '@/content';
import type { VideoId } from '@/content/generated-modules';
import { fill, sourcesOf, stripSources } from '@/logic/copy';
import { daysPerYear, exampleTotal, hoursPerYear, moneyInTenYears, moneyPerYear } from '@/logic/money';
import { getState, setState, useApp } from '@/store';
import { money } from '@/store/derived';
import { currentRegion } from '@/config/countries';
import { spacing, useColors } from '@/theme';

import type { StepProps } from './types';

export function VideoStep({ step, onNext }: StepProps) {
  const reasons = useApp((s) => s.reasons);
  const noLine = useApp((s) => s.noLine ?? days.day5.sayNo.lines[0]);
  const noDrink = useApp((s) => s.day7?.noDrink ?? false);
  const recordingUri = useApp((s) => (s.voice === 'mine' ? s.recordingUri : undefined));
  const id = (step.ref === 'lastSip' && noDrink ? 'lastSipNoDrink' : step.ref) as VideoId;
  return (
    <VideoExercise
      id={id}
      vars={{ 'reason 1': reasons[0], 'reason 2': reasons[1], 'reason 3': reasons[2], 'my no line': noLine }}
      ownRecordingUri={id === 'yourScript' ? recordingUri : undefined}
      onDone={onNext}
    />
  );
}

const CARD_SETS = {
  liar: days.day1.liar,
  push: days.day5.push,
  sleep: days.day6.sleep,
} as const;

/** Read cards, swipe (or tap) through. */
export function Cards({ step, onNext }: StepProps) {
  const set = CARD_SETS[step.ref as keyof typeof CARD_SETS];
  const { width } = useWindowDimensions();
  const [page, setPage] = useState(0);
  const last = page === set.cards.length - 1;
  const pageWidth = width - spacing.lg * 2;
  return (
    <View style={{ gap: spacing.md }}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / pageWidth))}
        contentOffset={{ x: page * pageWidth, y: 0 }}
      >
        {set.cards.map((card, i) => (
          <View key={card.title} style={{ width: pageWidth, paddingRight: spacing.xs }} accessibilityElementsHidden={i !== page}>
            <Card style={{ gap: spacing.md, padding: spacing.lg, minHeight: 320 }}>
              <Title>{card.title}</Title>
              <Paragraphs lines={card.body} numbered={'numbered' in card && card.numbered} />
              {'tags' in card && card.tags ? <SourceLinks tags={card.tags} /> : null}
            </Card>
          </View>
        ))}
      </ScrollView>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: spacing.xs }} accessibilityElementsHidden>
        {set.cards.map((card, i) => (
          <View key={card.title} style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: i === page ? '#0E5C57' : '#CFC6B9' }} />
        ))}
      </View>
      <Button title={last ? set.button : day0.auditC.button} onPress={() => (last ? onNext() : setPage(page + 1))} />
    </View>
  );
}

/** 1.2 My triggers (tick boxes plus text box). */
export function Triggers({ onNext }: StepProps) {
  const t = days.day1.triggers;
  const [picked, setPicked] = useState<string[]>(getState().triggers.filter((x) => (t.options as readonly string[]).includes(x)));
  const [otherOn, setOtherOn] = useState(false);
  const [other, setOther] = useState('');
  const [done, setDone] = useState(false);
  const toggle = (o: string) => setPicked((p) => (p.includes(o) ? p.filter((x) => x !== o) : [...p, o]));
  return (
    <View style={{ gap: spacing.md }}>
      <Title>{t.title}</Title>
      <Txt variant="bodyLarge">{t.question}</Txt>
      {t.options.map((o) => (
        <Choice key={o} multi label={o} selected={picked.includes(o)} onPress={() => toggle(o)} />
      ))}
      <Choice multi label={t.other} selected={otherOn} onPress={() => setOtherOn(!otherOn)} />
      {otherOn ? <Field placeholder={t.otherPlaceholder} value={other} onChangeText={setOther} maxLength={80} /> : null}
      {done ? (
        <>
          <Reply text={t.reply} />
          <Button title={day0.auditC.button} onPress={onNext} />
        </>
      ) : (
        <Button
          title={t.button}
          disabled={!picked.length && !other.trim()}
          onPress={() => {
            setState((s) => ({ triggers: [...new Set([...s.triggers, ...picked, ...(otherOn && other.trim() ? [other.trim()] : [])])] }));
            setDone(true);
          }}
        />
      )}
    </View>
  );
}

/** 2.1 True or false? */
export function Myths({ onNext }: StepProps) {
  const m = days.day2.myths;
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<'true' | 'false' | null>(null);
  const [closing, setClosing] = useState(false);
  if (closing) {
    return (
      <View style={{ gap: spacing.md }}>
        <Reply text={m.closing} tone="win" />
        <Button title={m.button} onPress={onNext} />
      </View>
    );
  }
  const item = m.items[i];
  const reply = pick === 'true' ? item.replyTrue : pick === 'false' ? item.replyFalse : null;
  return (
    <View style={{ gap: spacing.md }}>
      {i === 0 ? <Txt variant="callout">{m.intro}</Txt> : null}
      <Txt variant="caption" tone="muted">{`${i + 1} / ${m.items.length}`}</Txt>
      <Title>{`"${item.myth}"`}</Title>
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <View style={{ flex: 1 }}>
          <Choice label={m.options.true} selected={pick === 'true'} onPress={() => setPick('true')} />
        </View>
        <View style={{ flex: 1 }}>
          <Choice label={m.options.false} selected={pick === 'false'} onPress={() => setPick('false')} />
        </View>
      </View>
      {reply ? (
        <>
          {'answerLine' in item ? <Txt variant="bodyStrong">{item.answerLine}</Txt> : <Txt variant="bodyStrong">{item.answer}</Txt>}
          <Reply text={stripSources(reply)} />
          <SourceLinks tags={sourcesOf(reply)} />
          <Button
            title={day0.auditC.button}
            onPress={() => {
              setPick(null);
              if (i < m.items.length - 1) setI(i + 1);
              else setClosing(true);
            }}
          />
        </>
      ) : null}
    </View>
  );
}

/** 3.2 Fact cards. */
export function Facts({ onNext }: StepProps) {
  const f = days.day3.facts;
  const c = useColors();
  return (
    <View style={{ gap: spacing.md }}>
      <Txt variant="bodyLarge">{f.intro}</Txt>
      {f.cards.map((card) => (
        <Card key={card.big} style={{ gap: spacing.xs }}>
          <Txt variant="title" style={{ color: c.primary }}>
            {card.big}
          </Txt>
          <Txt variant="bodyLarge">{card.line}</Txt>
          <SourceLinks tags={card.tags} />
        </Card>
      ))}
      <Button title={f.button} onPress={onNext} />
    </View>
  );
}

/** Generic one-box write-in (3.3). */
export function Worry({ onNext }: StepProps) {
  const w = days.day3.worry;
  const [text, setText] = useState(getState().worry ?? '');
  const [done, setDone] = useState(false);
  return (
    <View style={{ gap: spacing.md }}>
      <Title>{w.title}</Title>
      <Txt variant="bodyLarge">{w.question}</Txt>
      <Txt variant="callout" tone="soft">
        {w.helper}
      </Txt>
      <Field multiline placeholder={w.placeholder} value={text} onChangeText={setText} maxLength={500} />
      {done ? (
        <>
          <Reply text={w.reply} tone="win" />
          <Button title={day0.auditC.button} onPress={onNext} />
        </>
      ) : (
        <Button
          title={w.button}
          disabled={!text.trim()}
          onPress={() => {
            setState({ worry: text.trim() });
            setDone(true);
          }}
        />
      )}
    </View>
  );
}

function Big({ value, label }: { value: string; label: string }) {
  const c = useColors();
  return (
    <Card>
      <Txt variant="bigNumber" style={{ color: c.text }}>
        {value}
      </Txt>
      <Txt variant="callout" tone="soft">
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
  return (
    <View style={{ gap: spacing.md }}>
      <Title>{k.title}</Title>
      <Txt variant="callout" tone="soft">
        {k.intro}
      </Txt>
      <Big value={money(moneyPerYear(dpw, cost))} label={k.perYearLabel} />
      <Big value={money(moneyInTenYears(dpw, cost))} label={k.tenYearsLabel} />
      <Txt variant="label">{k.hangoverQuestion}</Txt>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
        {k.hangoverOptions.map((o, i) => (
          <View key={o} style={{ minWidth: '30%', flexGrow: 1 }}>
            <Choice label={o} selected={hangover === i} onPress={() => setState({ hangoverAnswer: i })} />
          </View>
        ))}
      </View>
      {/* "Show 'about' before the number": the label says "about [days per year] full days". */}
      <Big value={`${hours}`} label={fill(k.hoursLabel, { 'days per year': daysPerYear(hours) })} />
      <Txt variant="caption" tone="soft">
        {fill(k.example, { 'example price': money(region.examplePrice), 'example total': money(exampleTotal(region.examplePrice)) })}
      </Txt>
      <Reply text={k.reply} tone="win" />
      <Button title={k.button} onPress={onNext} />
    </View>
  );
}

/** 4.2 What I will do with this money. */
export function Goal({ onNext }: StepProps) {
  const g = days.day4.goal;
  const saved = getState().goal;
  const [text, setText] = useState(saved?.text ?? '');
  const [price, setPrice] = useState(saved?.price ? String(saved.price) : '');
  const [done, setDone] = useState(false);
  return (
    <View style={{ gap: spacing.md }}>
      <Title>{g.title}</Title>
      <Txt variant="bodyLarge">{g.question}</Txt>
      <Field placeholder={g.placeholder} value={text} onChangeText={setText} maxLength={80} />
      <Field label={g.priceLabel} value={price} onChangeText={setPrice} keyboardType="decimal-pad" />
      {done ? (
        <>
          <Reply text={g.reply} tone="win" />
          <Button title={day0.auditC.button} onPress={onNext} />
        </>
      ) : (
        <Button
          title={g.button}
          disabled={!text.trim()}
          onPress={() => {
            const p = Number(price.replace(',', '.'));
            setState({ goal: { text: text.trim(), price: p > 0 ? p : undefined } });
            setDone(true);
          }}
        />
      )}
    </View>
  );
}

/** 5.2 Ways to say no. */
export function SayNo({ onNext }: StepProps) {
  const s = days.day5.sayNo;
  const [picked, setPicked] = useState<string | null>(null);
  const [said, setSaid] = useState(false);
  return (
    <View style={{ gap: spacing.md }}>
      <Txt variant="callout">{s.intro}</Txt>
      {s.lines.map((line) => (
        <Card key={line} tone={picked === line ? 'tint' : 'surface'} style={{ gap: spacing.sm }}>
          <Txt variant="heading">{`"${line}"`}</Txt>
          <Button
            title={s.pick}
            variant={picked === line ? 'primary' : 'secondary'}
            onPress={() => {
              setPicked(line);
              setSaid(false);
              setState({ noLine: line });
            }}
          />
        </Card>
      ))}
      {picked ? <Reply text={s.afterPick} /> : null}
      {picked && !said ? <Button title={s.saidButton} onPress={() => setSaid(true)} /> : null}
      {said ? (
        <>
          <Reply text={s.reply} tone="win" />
          <Button title={day0.auditC.button} onPress={onNext} />
        </>
      ) : null}
    </View>
  );
}

/** 5.3 What would you do? */
export function Situations({ onNext }: StepProps) {
  const q = days.day5.situations;
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);
  if (closing) {
    return (
      <View style={{ gap: spacing.md }}>
        <Reply text={q.closing} tone="win" />
        <Button title={q.button} onPress={onNext} />
      </View>
    );
  }
  const item = q.items[i];
  return (
    <View style={{ gap: spacing.md }}>
      {i === 0 ? <Txt variant="callout">{q.intro}</Txt> : null}
      <Txt variant="caption" tone="muted">{`${i + 1} / ${q.items.length}`}</Txt>
      <Title>{item.situation}</Title>
      {item.options.map((o, k) => (
        <Choice key={o} label={o} selected={pick === k} tone={pick === k && k === item.best ? 'correct' : 'default'} onPress={() => setPick(k)} />
      ))}
      {pick !== null ? (
        <>
          <Reply text={item.replies[pick]} tone={pick === item.best ? 'win' : 'tint'} />
          <Button
            title={day0.auditC.button}
            onPress={() => {
              setPick(null);
              if (i < q.items.length - 1) setI(i + 1);
              else setClosing(true);
            }}
          />
        </>
      ) : null}
    </View>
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
      {state !== 'done' ? <BreathingCircle key={run} running={state === 'running'} onFinish={() => setRunState('done')} /> : null}
      {state === 'running' && run === 0 ? (
        <Txt variant="callout" tone="soft" style={{ textAlign: 'center' }}>
          {b.voice}
        </Txt>
      ) : null}
      {state === 'idle' ? <Button title={b.start} onPress={() => setRunState('running')} /> : null}
      {state === 'done' ? (
        <>
          <Reply text={b.after} tone="win" />
          <Button
            title={b.again}
            variant="secondary"
            onPress={() => {
              setRun(run + 1);
              setRunState('running');
            }}
          />
          <Button title={b.done} onPress={onDone} />
        </>
      ) : null}
    </View>
  );
}

export function Breathing({ onNext }: StepProps) {
  return <BreathingTool onDone={onNext} />;
}

export function Record({ onNext }: StepProps) {
  return (
    <View style={{ gap: spacing.md }}>
      <Title>{days.day6.record.title}</Title>
      <ScriptRecorder onFinished={onNext} />
    </View>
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

/** Day complete: badge, message, share. Day 0 has its own message and a Close button. */
export function DayComplete({ day, onExit }: StepProps) {
  const route = useApp((s) => s.route);
  const c = useColors();
  if (day === 0) {
    return (
      <View style={{ gap: spacing.lg, alignItems: 'stretch' }}>
        <Reply text={day0.day0Complete.message} tone="win" />
        <Button title={day0.day0Complete.button} onPress={onExit} />
      </View>
    );
  }
  const d = COMPLETE[day as keyof typeof COMPLETE];
  return (
    <View style={{ gap: spacing.md }}>
      <Txt variant="label" style={{ color: c.onWinSoft, textAlign: 'center' }}>
        {d.badge}
      </Txt>
      <Txt variant="bodyLarge">{d.message}</Txt>
      {day === 6 && route === 'doctor' ? (
        <Card tone="win">
          <Txt variant="bodyStrong" style={{ color: c.onWinSoft }}>
            {days.day6.complete.doctorLine}
          </Txt>
        </Card>
      ) : null}
      <ShareCard text={d.shareText} badge={d.badge} />
      <Button title={day0.day0Complete.button} variant="ghost" onPress={() => router.replace('/')} />
    </View>
  );
}
