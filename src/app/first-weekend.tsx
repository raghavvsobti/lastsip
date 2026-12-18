import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Choice, Reply, Slider } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { StepLayout } from '@/components/step-layout';
import { Title } from '@/components/text';
import { later } from '@/content';
import { haptics } from '@/lib/haptics';
import { eActions } from '@/store/e-actions';
import { spacing } from '@/theme';
import { View } from 'react-native';

/** The morning after the first weekend free: how did the night go, then the "First clear weekend morning" score. */
export default function FirstWeekend() {
  const M = later.firstWeekendCard.morning;
  const [pick, setPick] = useState<number | null>(null);
  const [phase, setPhase] = useState<'ask' | 'slider'>('ask');
  const [score, setScore] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const done = () => {
    eActions.closeCard('fwMorning');
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };
  const next = later.day28.results.next;

  if (phase === 'slider') {
    const ends = M.sliderEnds as unknown as string[];
    return (
      <Screen stepLayout topBar={<TopBar mode="close" />}>
        <StepLayout
          footer={
            saved ? (
              <Button title={next} onPress={done} />
            ) : (
              <Button
                title={later.monthlyCards[2].saveButton ?? next}
                disabled={score === null}
                onPress={() => {
                  eActions.saveFirstWeekend(score ?? 0);
                  haptics.success();
                  setSaved(true);
                }}
              />
            )
          }
        >
          <Title>{M.sliderTitle}</Title>
          <Slider label={M.sliderBody} ends={[ends[0], ends[1]]} value={score} onChange={(v) => { setSaved(false); setScore(v); }} />
          {saved ? <Reply tone="win" text={M.sliderReply} /> : null}
        </StepLayout>
      </Screen>
    );
  }

  return (
    <Screen stepLayout topBar={<TopBar mode="close" />}>
      <StepLayout footer={pick === 0 || pick === 1 ? <Button title={next} onPress={() => setPhase('slider')} /> : undefined}>
        <Title>{M.question}</Title>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
          {M.options.map((o, i) => (
            <Choice
              key={o}
              label={o}
              selected={pick === i}
              onPress={() => {
                setPick(i);
                if (i === 2) {
                  eActions.closeCard('fwMorning');
                  router.replace('/slip');
                }
              }}
            />
          ))}
        </View>
        {pick === 0 ? <Reply tone="win" text={M.replyEasy} /> : null}
        {pick === 1 ? <Reply tone="win" text={M.replyHard} /> : null}
      </StepLayout>
    </Screen>
  );
}
