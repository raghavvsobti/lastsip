/**
 * "Your 30 days": replaces the Day 30 milestone for people who made the 30-day promise (7.4a).
 * Behind `feature.thirtyDayPromise` (owner decision). `[snapshot changes]` has no source yet and stays hidden.
 */
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { personal } from '@/content';
import { useNow } from '@/hooks/use-now';
import { fill } from '@/logic/copy';
import { dateStart } from '@/logic/day7';
import { canRepeatThirty, day30DateOf } from '@/logic/promise';
import { localDateKey } from '@/logic/time';
import { setState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { derive } from '@/store/derived';
import { spacing, useColors } from '@/theme';

type Choice = 'forever' | 'again' | 'coach';

const longDate = (key: string) => new Intl.DateTimeFormat(undefined, { dateStyle: 'long' }).format(new Date(dateStart(key)));

export function YourThirtyDays({ onClose, onNormal }: { onClose: () => void; onNormal: () => void }) {
  const Y = personal.yourThirtyDays;
  const c = useColors();
  const s = useApp((x) => x);
  const now = useNow(60_000);
  const d = derive(s, now);
  const [choice, setChoice] = useState<Choice | null>(null);
  const reasons = s.reasons.filter(Boolean);
  const summary = [fill(Y.money, { 'money saved': d.savedText }), fill(Y.freeDays, { 'total free days': d.totalFreeDays })];
  const againDate = day30DateOf(now);
  const reply =
    choice === 'forever'
      ? fill(Y.replyForever, { date: longDate(localDateKey(now)) })
      : choice === 'again'
        ? fill(Y.replyAgain, { 'Day 30 date': longDate(s.promise?.day30Date ?? againDate) })
        : choice === 'coach'
          ? Y.replyCoach
          : null;
  const pick = (next: Choice) => {
    if (next === 'forever') actions.makePromiseForever(Y.foreverLine);
    if (next === 'again') actions.repeatThirtyDays();
    if (next === 'coach') {
      // The coach sees the 30-day summary before the chat.
      setState((x) => ({ coach: { ...x.coach, messages: [...x.coach.messages, { id: `thirty-${Date.now()}`, from: 'system' as const, text: summary.join(' '), at: Date.now() }].slice(-200) } }));
    }
    setChoice(next);
  };
  return (
    <Screen topBar={<TopBar mode="close" onLeave={onClose} />}>
      <Title>{Y.title}</Title>
      <Txt variant="bodyLarge">{Y.intro}</Txt>
      <Card tone="win" style={{ gap: spacing.xs }}>
        {summary.map((l) => (
          <Txt key={l} variant="heading" style={{ color: c.onWinSoft }}>
            {l}
          </Txt>
        ))}
      </Card>
      {reasons.length ? (
        <View style={{ gap: spacing.xs }}>
          <Txt variant="label">{Y.reasonsIntro}</Txt>
          {reasons.map((r) => (
            <Txt key={r} variant="bodyLarge">
              {r}
            </Txt>
          ))}
        </View>
      ) : null}
      <Txt variant="heading">{Y.next}</Txt>
      {reply ? <Reply tone="win" text={reply} /> : null}
      {choice === null ? (
        <>
          <Button title={Y.buttons.forever} onPress={() => pick('forever')} />
          {canRepeatThirty(s.promise?.repeats30) ? <Button title={Y.buttons.again} variant="secondary" onPress={() => pick('again')} /> : null}
          <Button title={Y.buttons.coach} variant="secondary" onPress={() => pick('coach')} />
        </>
      ) : choice === 'forever' ? (
        <Button title={personal.pickDay7.next} onPress={onNormal} />
      ) : choice === 'coach' ? (
        <Button title={personal.pickDay7.next} onPress={() => router.replace('/coach')} />
      ) : (
        <Button title={personal.pickDay7.next} onPress={onClose} />
      )}
    </Screen>
  );
}
