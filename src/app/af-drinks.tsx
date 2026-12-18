import { router } from 'expo-router';
import { useEffect } from 'react';

import { Button } from '@/components/button';
import { Paragraphs } from '@/components/copy-text';
import { Screen, TopBar } from '@/components/screen';
import { StepLayout } from '@/components/step-layout';
import { Title } from '@/components/text';
import { later } from '@/content';
import { eActions } from '@/store/e-actions';

/** Tools: "About alcohol-free beer and wine". Also shown once when the user saves an alcohol-free chip. */
export default function AfDrinks() {
  const A = later.afDrinks;
  useEffect(() => eActions.markAfSeen(), []);
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar mode="close" />}>
      <StepLayout footer={<Button title={A.button} onPress={back} />}>
        <Title>{A.title}</Title>
        <Paragraphs lines={A.paragraphs} />
      </StepLayout>
    </Screen>
  );
}
