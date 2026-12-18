import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { BadgeArt } from '@/components/badge-art';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen, TopBar } from '@/components/screen';
import { ShareCard } from '@/components/share-card';
import { Title, Txt } from '@/components/text';
import { Field } from '@/components/controls';
import { after, generated, later } from '@/content';
import { useNow } from '@/hooks/use-now';
import { fill } from '@/logic/copy';
import { derive } from '@/store/derived';
import { featureOn } from '@/config/features';
import { showsYourThirtyDays } from '@/logic/promise';
import { YourThirtyDays } from '@/screens/your-30-days';
import { getState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { spacing, useColors, useTypography } from '@/theme';

/** Milestone screens (Day 1, 3, 7, 30, 90, 365). */
export default function Milestone() {
  const { radius } = useTypography();
  const c = useColors();
  const { day: raw } = useLocalSearchParams<{ day: string }>();
  const day = Number(raw);
  const now = useNow();
  const d = useApp((s) => derive(s, now));
  const yearRow = after.milestones.find((x) => !Number.isFinite(x.day));
  const years = Math.round(day / 365);
  // Rows by day; "Each year after 5" for 6 years and on; total-free-days badges (negative day) for users with a slip.
  const total = day < 0 ? generated.badges.find((b) => b.total && b.day === -day) : undefined;
  const m =
    after.milestones.find((x) => x.day === day) ??
    (day > 1825 && day % 365 === 0 && yearRow ? { day, badge: fill(yearRow.badge, { N: years }), title: fill(yearRow.title, { N: years }), message: fill(yearRow.message, { N: years }), button: yearRow.button } : undefined) ??
    (total && yearRow ? { day, badge: total.name, title: total.name, message: total.message, button: yearRow.button } : undefined);
  const importance = useApp((s) => s.readiness.importanceReason);
  const [adding, setAdding] = useState(false);
  const [goodThing, setGoodThing] = useState('');
  const [sharing, setSharing] = useState(false);
  // Decided once on opening: "Make it my promise for good" changes the promise while the card is still showing its reply.
  const [thirty, setThirty] = useState(() => showsYourThirtyDays(featureOn('thirtyDayPromise'), getState().promise, day));
  const seenDay = m?.day;
  useEffect(() => {
    if (seenDay !== undefined) actions.markMilestoneSeen(seenDay);
  }, [seenDay]);
  if (!m) return <Redirect href="/" />;
  const x = after.milestoneExtras;
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  // 30-day promisers see "Your 30 days" in place of this screen (feature.thirtyDayPromise, owner decision).
  if (thirty) return <YourThirtyDays onClose={close} onNormal={() => setThirty(false)} />;

  const primary = () => {
    switch (m.day) {
      case 3:
        router.replace('/timeline');
        return;
      case 7:
        setSharing(true);
        return;
      case 14:
      case 270:
        setAdding(true);
        return;
      case 60:
        router.replace('/progress');
        return;
      case 30:
        router.replace('/script?kind=main&version=D');
        return;
      case 180:
        router.replace('/ongoing/thought-check?item=first');
        return;
      case 730:
      case 1095:
        router.replace('/story');
        return;
      case 1825:
        router.replace('/reasons');
        return;
      case 90:
        router.replace('/story');
        return;
      case 365:
        router.replace('/mentor');
        return;
      default:
        close();
    }
  };

  return (
    <Screen topBar={<TopBar mode="close" onLeave={close} />}>
      <View style={{ alignItems: 'center', gap: spacing.sm }}>
        <View style={{ backgroundColor: c.winSoft, borderRadius: radius.full, padding: spacing.md }}>
          <BadgeArt earned size={112} />
        </View>
        <Txt variant="label" style={{ color: c.winIcon, textAlign: 'center', letterSpacing: 0.6 }}>
          {m.badge}
        </Txt>
        <Title style={{ textAlign: 'center' }}>{m.title}</Title>
        <Txt variant="bodyLarge" style={{ textAlign: 'center' }}>
          {fill(m.message, { 'money saved': d.savedText, 'importance reason': importance ?? '' })}
        </Txt>
      </View>
      {m.day === 30 ? (
        <Card tone="win" style={{ gap: spacing.sm }}>
          <ShareCard text={`${x.day30Card.title} ${x.day30Card.line}`} badge={m.badge} />
        </Card>
      ) : null}
      {adding ? (
        <View style={{ gap: spacing.sm }}>
          <Field multiline placeholder={later.checkinQ5.placeholder} accessibilityLabel={later.checkinQ5.placeholder} value={goodThing} onChangeText={setGoodThing} maxLength={140} />
          <Button
            title={later.monthlyCards[2].saveButton ?? m.button}
            disabled={!goodThing.trim()}
            onPress={() => {
              actions.addGoodThingDaily(goodThing.trim());
              close();
            }}
          />
        </View>
      ) : sharing ? <ShareCard text={x.day7ShareText} badge={m.badge} /> : <Button title={m.button} onPress={primary} />}
      {m.day === 30 && !sharing ? <Button title={x.day30Sam} variant="secondary" icon="play" onPress={() => router.push('/sam?from=day30')} /> : null}
    </Screen>
  );
}
