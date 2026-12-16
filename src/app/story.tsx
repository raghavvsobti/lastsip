import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Field, Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { after } from '@/content';
import { setState } from '@/store';

/** Story invite (Day 90). Saved on the device until a stories backend exists. */
export default function Story() {
  const S = after.milestoneExtras.story;
  const [text, setText] = useState('');
  const [sent, setSent] = useState(false);
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen topBar={<TopBar mode="close" />}>
      <Title>{S.title}</Title>
      <Txt variant="bodyLarge">{S.body}</Txt>
      <Field multiline placeholder={S.placeholder} value={text} onChangeText={setText} maxLength={2000} />
      {sent ? (
        <Reply tone="win" text={S.reply} />
      ) : (
        <>
          <Button
            title={S.send}
            disabled={!text.trim()}
            onPress={() => {
              setState({ story: { text: text.trim(), sentAt: Date.now() } });
              setSent(true);
            }}
          />
          <Button title={S.notNow} variant="ghost" onPress={back} />
        </>
      )}
    </Screen>
  );
}
