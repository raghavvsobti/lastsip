import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { BadgeArt } from '@/components/badge-art';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen, TopBar } from '@/components/screen';
import { ShareCard } from '@/components/share-card';
import { Title, Txt } from '@/components/text';
import { after } from '@/content';
import { featureOn } from '@/config/features';
import { showsYourThirtyDays } from '@/logic/promise';
import { YourThirtyDays } from '@/screens/your-30-days';
import { getState } from '@/store';
import { actions } from '@/store/actions';
import { spacing, useColors, useTypography } from '@/theme';

/** Milestone screens (Day 1, 3, 7, 30, 90, 365). */
export default function Milestone() {
  const { radius } = useTypography();
  const c = useColors();
  const { day: raw } = useLocalSearchParams<{ day: string }>();
  const day = Number(raw);
  const m = after.milestones.find((x) => x.day === day);
  const [sharing, setSharing] = useState(false);
  // Decided once on opening: "Make it my promise for good" changes the promise while the card is still showing its reply.
  const [thirty, setThirty] = useState(() => showsYourThirtyDays(featureOn('thirtyDayPromise'), getState().promise, day));
  useEffect(() => {
    if (m) actions.markMilestoneSeen(m.day);
  }, [m]);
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
      case 30:
        router.replace('/script?kind=main&version=D');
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
          {m.message}
        </Txt>
      </View>
      {m.day === 30 ? (
        <Card tone="win" style={{ gap: spacing.sm }}>
          <ShareCard text={`${x.day30Card.title} ${x.day30Card.line}`} badge={m.badge} />
        </Card>
      ) : null}
      {sharing ? <ShareCard text={x.day7ShareText} badge={m.badge} /> : <Button title={m.button} onPress={primary} />}
      {m.day === 30 && !sharing ? <Button title={x.day30Sam} variant="secondary" icon="play" onPress={() => router.push('/sam?from=day30')} /> : null}
    </Screen>
  );
}
