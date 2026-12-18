import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Paragraphs } from '@/components/copy-text';
import { Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { StepLayout } from '@/components/step-layout';
import { Title } from '@/components/text';
import { later } from '@/content';
import { getState } from '@/store';
import { eActions } from '@/store/e-actions';

/** Guide invite (Day 180): "Start the training" or "Not now" (shows once more 30 days later). */
export default function GuideInvite() {
  const G = later.guideInvite;
  const [started, setStarted] = useState(false);
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const count = (getState().guideInvite?.count ?? 0) + 1;
  const lines = [...G.paragraphs.slice(0, 3), ...G.training, ...G.paragraphs.slice(3)];
  return (
    <Screen stepLayout topBar={<TopBar mode="close" />}>
      <StepLayout
        footer={
          started ? (
            <Button title={later.day28.results.next} onPress={back} />
          ) : (
            <>
              <Button
                title={G.buttons[0]}
                onPress={() => {
                  eActions.setGuideInvite({ shownAt: Date.now(), count });
                  eActions.setGuideStatus('training');
                  setStarted(true);
                }}
              />
              <Button
                title={G.buttons[1]}
                variant="ghost"
                onPress={() => {
                  eActions.setGuideInvite({ shownAt: Date.now(), notNowAt: Date.now(), count });
                  back();
                }}
              />
            </>
          )
        }
      >
        <Title>{G.title}</Title>
        <Paragraphs lines={lines} />
        {started ? <Reply tone="win" text={G.replyStart} /> : null}
      </StepLayout>
    </Screen>
  );
}
