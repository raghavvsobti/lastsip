import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Paragraphs } from '@/components/copy-text';
import { Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { StepLayout } from '@/components/step-layout';
import { Title } from '@/components/text';
import { later } from '@/content';
import { setState } from '@/store';
import { eActions } from '@/store/e-actions';

/** Mentor invite (Day 365). "Yes, tell me more" tells the coach; "Not now" shows it once more 30 days later. */
export default function Mentor() {
  const M = later.mentorInvite;
  const [yes, setYes] = useState(false);
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar mode="close" />}>
      <StepLayout
        footer={
          yes ? (
            <Button title={later.day28.results.next} onPress={back} />
          ) : (
            <>
              <Button
                title={M.buttons[0]}
                onPress={() => {
                  setState({ mentorInterestAt: Date.now() });
                  eActions.setMentorInvite({ shownAt: Date.now() });
                  setYes(true);
                }}
              />
              <Button
                title={M.buttons[1]}
                variant="ghost"
                onPress={() => {
                  eActions.setMentorInvite({ shownAt: Date.now(), notNowAt: Date.now() });
                  back();
                }}
              />
            </>
          )
        }
      >
        <Title>{M.title}</Title>
        <Paragraphs lines={M.paragraphs} />
        {yes ? <Reply tone="win" text={M.reply} /> : null}
      </StepLayout>
    </Screen>
  );
}
