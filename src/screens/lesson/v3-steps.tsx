/**
 * Version 3 lesson screens for Days 2 to 6 (workstream C): 2.2a Your scale, 3.4a/4.4a/5.4a/6.5a Try the
 * words, 5.2b When they ask why, 6.0 Am I giving something up?, 6.3e The first few weeks, honestly and
 * 6.3f Medicine helps too. Copy: src/content/days.ts (word for word from content/full_scripts_v3.md).
 * 6.3e, 6.3f and 5.2b also open from the Tools tab.
 */
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Bullets, Paragraphs } from '@/components/copy-text';
import { Choice, Reply, Slider } from '@/components/controls';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { days } from '@/content';
import { haptics } from '@/lib/haptics';
import { fill } from '@/logic/copy';
import { compareWithYesterday, identityBand, lastRating, recordRating } from '@/logic/identity';
import { SCALE_IDS, scaleMovement, type ScaleAnswer } from '@/logic/scale';
import { setState, useApp } from '@/store';
import { exercise } from '@/store/actions';
import { spacing, useColors } from '@/theme';

import { usePregnancy } from '../exercises/common';
import type { StepProps } from './types';

const NEXT = days.scale.button;

/** Marks a read card as shown, so its Tools row appears. */
function markSeen(key: 'myLines' | 'firstWeeks' | 'medicine') {
  setState((s) => ({ seenCards: { ...s.seenCards, [key]: s.seenCards?.[key] ?? Date.now() } }));
}

function Dots({ page, total, label }: { page: number; total: number; label: string }) {
  const c = useColors();
  return (
    <View style={{ flexDirection: 'row', gap: 6 }} accessible accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 1, now: page + 1, max: total }}>
      {Array.from({ length: total }, (_, i) => (
        <View key={i} style={{ width: i === page ? 20 : 8, height: 8, borderRadius: 4, backgroundColor: i === page ? c.primary : c.surfaceSunk }} />
      ))}
    </View>
  );
}

/** One of the four scale options as radio cards. */
function ScaleOptions({ value, onPick }: { value: ScaleAnswer | undefined; onPick: (a: ScaleAnswer) => void }) {
  return (
    <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
      {SCALE_IDS.map((id, i) => (
        <Choice key={id} label={days.scale.options[i]} selected={value === id} onPress={() => onPick(id)} />
      ))}
    </View>
  );
}

/** 2.2a Your scale. Saves `scale.day2`. */
export function ScaleDay2({ onNext }: StepProps) {
  const saved = useApp((s) => s.scale?.day2);
  const S = days.scale;
  return (
    <StepLayout footer={<Button title={NEXT} disabled={!saved} onPress={onNext} />}>
      <Title>{S.title}</Title>
      <Txt variant="bodyLarge">{S.body}</Txt>
      <ScaleOptions value={saved} onPick={(a) => setState((s) => ({ scale: { ...s.scale, day2: a } }))} />
      {saved ? (
        <Animated.View entering={FadeInDown.duration(220)}>
          <Reply text={S.replies[saved]} tone="win" />
        </Animated.View>
      ) : null}
    </StepLayout>
  );
}

/** 6.0 Am I giving something up? Three cards, then the Day 6 scale question. Saves `scale.day6`. */
export function GiveUp({ onNext }: StepProps) {
  const G = days.day6.giveUp;
  const [page, setPage] = useState(0);
  const day2 = useApp((s) => s.scale?.day2);
  const day6 = useApp((s) => s.scale?.day6);
  const top = useApp((s) => s.gains?.top?.trim());
  const card = G.cards[page];
  const last = page === G.cards.length - 1;
  const body: readonly string[] = last ? (top ? card.body.map((l) => fill(l, { 'top gain': top })) : G.cards[2].bodyEmpty) : card.body;
  // With no Day 2 answer, the first sentence of the question is hidden.
  const question = day2 ? fill(G.question, { 'Day 2 scale answer': G.day2Answer[day2] }) : G.question.slice(G.question.indexOf('For you'));
  return (
    <StepLayout
      key={page}
      footer={<Button title={G.button} disabled={last && !day6} onPress={() => (last ? onNext() : setPage(page + 1))} />}
    >
      <Dots page={page} total={G.cards.length} label={card.title} />
      <Title>{card.title}</Title>
      <Paragraphs lines={body} />
      {last ? (
        <>
          <Txt variant="bodyStrong">{question}</Txt>
          <ScaleOptions value={day6} onPick={(a) => setState((s) => ({ scale: { ...s.scale, day6: a } }))} />
          {day6 ? (
            <Animated.View entering={FadeInDown.duration(220)}>
              <Reply text={G.replies[scaleMovement(day2, day6)]} tone="win" />
            </Animated.View>
          ) : null}
        </>
      ) : null}
    </StepLayout>
  );
}

/** 3.4a, 4.4a, 5.4a, 6.5a Try the words. Saves `identity[]`; "Skip today" saves null and shows no reply. */
export function TryWords({ day, onNext }: StepProps) {
  const T = days.tryWords;
  const d = Math.min(Math.max(day, 3), 6) as 3 | 4 | 5 | 6;
  const identity = useApp((s) => s.identity);
  const noLine = useApp((s) => s.noLine);
  const c = useColors();
  const last = lastRating(identity, d);
  const [rating, setRating] = useState<number | null>(null);
  const [saved, setSaved] = useState<number | null>(null);
  const small =
    d === 4 ? (last !== null ? fill(T.lines[4], { 'last rating': last }) : T.linesFallback[4]) : d === 5 ? (noLine ? T.lines[5] : T.linesFallback[5]) : T.lines[d];
  const record = (value: number | null) => setState((s) => ({ identity: recordRating(s.identity, d, value, Date.now()) }));
  const cmp = saved === null ? null : compareWithYesterday(d, saved, last);
  const reply = saved === null ? null : [T.replies[identityBand(saved)], cmp ? fill(T.compare[cmp], { 'last rating': last ?? '' }) : null].filter(Boolean).join(' ');
  return (
    <StepLayout
      footer={
        saved !== null ? (
          <Button title={NEXT} onPress={onNext} />
        ) : (
          <>
            <Button
              title={T.buttons.save}
              disabled={rating === null}
              onPress={() => {
                record(rating);
                haptics.success();
                setSaved(rating);
              }}
            />
            <Button
              title={T.buttons.skip}
              variant="ghost"
              onPress={() => {
                record(null);
                onNext();
              }}
            />
          </>
        )
      }
    >
      <Title>{T.title}</Title>
      <Txt variant="bodyLarge">{T.body}</Txt>
      <Card style={{ padding: spacing.lg }}>
        <Txt variant="title" style={{ fontSize: 26, lineHeight: 32, color: c.text }}>
          {T.big}
        </Txt>
      </Card>
      <Txt variant="callout" tone="soft">
        {small}
      </Txt>
      <Slider label={T.question} ends={T.ends} value={saved ?? rating} onChange={saved === null ? setRating : () => undefined} />
      {reply ? (
        <Animated.View entering={FadeInDown.duration(220)}>
          <Reply text={reply} tone="win" />
        </Animated.View>
      ) : null}
    </StepLayout>
  );
}

/** The "When they ask why" cards the user may see (card 3 is hidden for `pregnant_stop_now` and `pregnant_dependent`). */
export function whyAskCards(pregnancy: string) {
  const hide = pregnancy === 'pregnant_stop_now' || pregnancy === 'pregnant_dependent';
  return days.day5.whyAsk.cards.filter((card) => !(hide && card.id === 'pregnantNope'));
}

/** 5.2b When they ask why. Saved cards go to Tools, "My lines" (`myLines` holds the card ids). Also opens from Tools. */
export function WhyAskCards({ onDone }: { onDone: () => void }) {
  const W = days.day5.whyAsk;
  const { pregnancy } = usePregnancy();
  const cards = whyAskCards(pregnancy);
  const saved = useApp((s) => s.myLines);
  const [page, setPage] = useState(0);
  useEffect(() => markSeen('myLines'), []);
  const card = cards[page];
  const last = page === cards.length - 1;
  const on = saved.includes(card.id);
  const hurts = card.id === 'pregnantNope' || card.id === 'pregnantPrivate';
  return (
    <StepLayout key={card.id} footer={<Button title={last ? W.done : NEXT} onPress={() => (last ? onDone() : setPage(page + 1))} />}>
      {page === 0 ? (
        <>
          <Title>{W.title}</Title>
          <Txt variant="callout" tone="soft">
            {W.intro}
          </Txt>
        </>
      ) : null}
      <Dots page={page} total={cards.length} label={`${W.title} ${page + 1}`} />
      <Card style={{ gap: spacing.sm, padding: spacing.lg }}>
        <Txt variant="label" tone="soft">
          {W.ask}
        </Txt>
        <Txt variant="title" style={{ fontSize: 24, lineHeight: 30 }}>
          {card.ask}
        </Txt>
        <Txt variant="label" tone="soft">
          {W.say}
        </Txt>
        <Txt variant="title" style={{ fontSize: 24, lineHeight: 30 }}>
          {card.say}
        </Txt>
      </Card>
      {hurts ? (
        <Txt variant="callout" tone="soft">
          {W.hurts}
        </Txt>
      ) : null}
      <Button
        title={W.save}
        variant={on ? 'secondary' : 'primary'}
        icon={on ? 'check' : undefined}
        onPress={() => {
          haptics.success();
          setState((s) => ({ myLines: on ? s.myLines.filter((id) => id !== card.id) : [...s.myLines, card.id] }));
        }}
      />
    </StepLayout>
  );
}

export function WhyAsk({ onNext }: StepProps) {
  return <WhyAskCards onDone={onNext} />;
}

/** 6.3e The first few weeks, honestly. Four cards. Also opens from Tools. */
export function FirstWeeksCards({ onDone }: { onDone: () => void }) {
  const F = days.day6.firstWeeks;
  const c = useColors();
  const [page, setPage] = useState(0);
  const card = F.cards[page];
  const last = page === F.cards.length - 1;
  return (
    <StepLayout key={page} footer={<Button title={last ? F.button : NEXT} onPress={() => { if (last) { markSeen('firstWeeks'); onDone(); } else setPage(page + 1); }} />}>
      <Dots page={page} total={F.cards.length} label={card.title} />
      <Title>{card.title}</Title>
      <Paragraphs lines={card.body} />
      {'red' in card ? (
        <Card tone="sos" style={{ gap: spacing.sm }}>
          <Txt variant="bodyStrong" style={{ color: c.onSosSoft }}>
            {card.red}
          </Txt>
          <Button title={card.redButtons.clinic} variant="secondary" icon="phone" onPress={() => router.push('/clinics')} />
          <Button title={card.redButtons.support} variant="sos" icon="phone" onPress={() => router.push('/crisis')} />
        </Card>
      ) : null}
      {'small' in card ? (
        <Txt variant="callout" tone="soft">
          {card.small}
        </Txt>
      ) : null}
    </StepLayout>
  );
}

export function FirstWeeks({ onNext }: StepProps) {
  return <FirstWeeksCards onDone={onNext} />;
}

/** 6.3f Medicine helps too. Two cards, no doses and no brand names. Also opens from Tools. */
export function MedicineCards({ onDone }: { onDone: () => void }) {
  const M = days.day6.medicine;
  const { pregnancy } = usePregnancy();
  const added = useApp((s) => Boolean(s.doctorCard.medicineQuestion));
  const [page, setPage] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const card = M.cards[page];
  useEffect(() => markSeen('medicine'), []);
  if (page === 0) {
    return (
      <StepLayout key="m1" footer={<Button title={NEXT} onPress={() => setPage(1)} />}>
        <Dots page={0} total={2} label={card.title} />
        <Title>{card.title}</Title>
        <Paragraphs lines={card.body} />
      </StepLayout>
    );
  }
  const c2 = M.cards[1];
  return (
    <StepLayout
      key="m2"
      footer={
        <>
          <Button
            title={M.buttons.add}
            variant="secondary"
            icon={added ? 'check' : undefined}
            onPress={() => {
              exercise.doctorCard({ medicineQuestion: true });
              haptics.success();
              setJustAdded(true);
            }}
          />
          <Button title={M.buttons.gotIt} onPress={onDone} />
        </>
      }
    >
      <Dots page={1} total={2} label={c2.title} />
      <Title>{c2.title}</Title>
      <Bullets items={c2.bullets} variant="bodyLarge" />
      <Paragraphs lines={c2.body} />
      <Txt variant="bodyStrong">{pregnancy !== 'none' ? M.footerBaby : M.footer}</Txt>
      <Txt variant="caption" tone="soft">
        {M.onMedicine}
      </Txt>
      {justAdded ? <Reply text={M.replyAdded} tone="win" /> : null}
    </StepLayout>
  );
}

export function MedicineHelps({ onNext }: StepProps) {
  return <MedicineCards onDone={onNext} />;
}

