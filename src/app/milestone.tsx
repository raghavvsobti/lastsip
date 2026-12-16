import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { BadgeArt } from '@/components/badge-art';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Screen, TopBar } from '@/components/screen';
import { ShareCard } from '@/components/share-card';
import { Title, Txt } from '@/components/text';
import { after } from '@/content';
import { actions } from '@/store/actions';
import { spacing } from '@/theme';

/** Milestone screens (Day 1, 3, 7, 30, 90, 365). */
export default function Milestone() {
  const { day: raw } = useLocalSearchParams<{ day: string }>();
  const day = Number(raw);
  const m = after.milestones.find((x) => x.day === day);
  const [sharing, setSharing] = useState(false);
  useEffect(() => {
    if (m) actions.markMilestoneSeen(m.day);
  }, [m]);
  if (!m) return null;
  const x = after.milestoneExtras;
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));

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
        <BadgeArt earned size={112} />
        <Txt variant="label" tone="win">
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
    </Screen>
  );
}
