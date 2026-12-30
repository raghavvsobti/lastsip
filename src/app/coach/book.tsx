import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { CoachUnavailable } from '@/components/coach-unavailable';
import { Card } from '@/components/card';
import { Choice, Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { env } from '@/config/env';
import { app, support } from '@/content';
import { fill } from '@/logic/copy';
import { coachService } from '@/services/coach';
import { spacing } from '@/theme';

const SLOTS = [9 * 60, 11 * 60 + 30, 17 * 60, 18 * 60 + 30, 20 * 60, 21 * 60];

/** Book a call: 15 or 30 minutes, a day in the next 5 days, a time slot. Stored locally (stub). */
export default function BookCall() {
  return env.playBuild ? <CoachUnavailable /> : <BookCallStub />;
}

function BookCallStub() {
  const B = support.coach.book;
  const [len, setLen] = useState(0);
  const [dayIdx, setDayIdx] = useState(0);
  const [slot, setSlot] = useState<number | null>(null);
  const [booked, setBooked] = useState(false);
  const [dayList] = useState(() => Array.from({ length: 5 }, (_, i) => {
    const day = new Date();
    day.setDate(day.getDate() + i + 1);
    day.setHours(0, 0, 0, 0);
    return day.getTime();
  }));
  const atSlot = (m: number) => new Date(dayList[dayIdx]).setHours(Math.floor(m / 60), m % 60);
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const fmtDay = (t: number) => new Intl.DateTimeFormat(undefined, { weekday: 'short', day: 'numeric' }).format(t);
  const fmtTime = (m: number) => new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(atSlot(m));
  return (
    <Screen
      topBar={<TopBar />}
      footer={
        booked ? (
          <Button title={app.sos.close} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
        ) : (
          <Button
            title={B.button}
            disabled={slot === null}
            onPress={() => {
              void coachService.bookCall(atSlot(slot!), len === 0 ? 15 : 30);
              setBooked(true);
            }}
          />
        )
      }
    >
      <Title>{fill(B.title, { 'coach name': env.coachName })}</Title>
      {booked && slot !== null ? (
        <Card tone="tint">
          <Txt variant="heading">{fmtDay(dayList[dayIdx])} · {fmtTime(slot)}</Txt>
          <Txt variant="label">{B.durations[len]}</Txt>
          <Reply tone="win" text={B.reply} />
        </Card>
      ) : (
        <View style={{ gap: spacing.md }}>
          <Txt variant="callout" tone="soft">
            {B.line}
          </Txt>
          <Txt variant="heading" accessibilityRole="header">{B.q1}</Txt>
          <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
            {B.durations.map((d, i) => (
              <View key={d} style={{ flexGrow: 1, minWidth: '45%' }}>
                <Choice label={d} selected={len === i} onPress={() => setLen(i)} />
              </View>
            ))}
          </View>
          <Txt variant="heading" accessibilityRole="header">{B.q2}</Txt>
          <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            {dayList.map((t, i) => (
              <View key={t} style={{ minWidth: '45%', flexGrow: 1 }}>
                <Choice label={fmtDay(t)} selected={dayIdx === i} onPress={() => setDayIdx(i)} />
              </View>
            ))}
          </View>
          <Txt variant="heading" accessibilityRole="header">{B.q3}</Txt>
          <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            {SLOTS.map((m) => (
              <View key={m} style={{ minWidth: '45%', flexGrow: 1 }}>
                <Choice label={fmtTime(m)} selected={slot === m} onPress={() => setSlot(m)} />
              </View>
            ))}
          </View>
          <Txt variant="caption" tone="soft">
            {fill(B.smallPrint, { 'time zone': tz })}
          </Txt>
        </View>
      )}
    </Screen>
  );
}
