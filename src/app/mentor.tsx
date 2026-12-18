import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { after } from '@/content';
import { setState } from '@/store';

/** Mentor invite (Day 365). */
export default function Mentor() {
  const M = after.milestoneExtras.mentor;
  const [yes, setYes] = useState(false);
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen topBar={<TopBar mode="close" />}>
      <Title>{M.title}</Title>
      {M.body.map((line) => (
        <Txt key={line} variant="bodyLarge">{line}</Txt>
      ))}
      {yes ? (
        <Reply tone="win" text={M.reply} />
      ) : (
        <>
          <Button
            title={M.yes}
            onPress={() => {
              setState({ mentorInterestAt: Date.now() });
              setYes(true);
            }}
          />
          <Button title={M.notNow} variant="ghost" onPress={back} />
        </>
      )}
    </Screen>
  );
}
