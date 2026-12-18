import { router } from 'expo-router';

import { Button } from '@/components/button';
import { Paragraphs } from '@/components/copy-text';
import { Screen, TopBar } from '@/components/screen';
import { StepLayout } from '@/components/step-layout';
import { Title } from '@/components/text';
import { currentRegion } from '@/config/countries';
import { later } from '@/content';
import { fill } from '@/logic/copy';

/** "How to be a good buddy": shown once, the first time a buddy chat opens (the chat itself needs the buddy backend). */
export default function GoodBuddy() {
  const G = later.communityE.goodBuddy;
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const emergency = currentRegion().emergency;
  return (
    <Screen stepLayout topBar={<TopBar mode="close" />}>
      <StepLayout footer={<Button title={G.button} onPress={back} />}>
        <Title>{G.title}</Title>
        <Paragraphs numbered lines={G.items.map((x) => fill(x, { 'local emergency number': emergency }))} />
      </StepLayout>
    </Screen>
  );
}
