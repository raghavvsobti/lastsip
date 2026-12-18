import { router } from 'expo-router';

import { Button } from '@/components/button';
import { Paragraphs } from '@/components/copy-text';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { featureOn } from '@/config/features';
import { day0 } from '@/content';
import { useApp } from '@/store';
import { programState } from '@/store/derived';

import { callHelpline } from '@/screens/safety/common';

/**
 * 0.4b-help "Hard to get a doctor?". Opens from the 0.4b link, the second "Remind me
 * later", 0.4b-plan option 6, 7.0a and D.5. Lines 4 and 5 and the last paragraph change
 * for `already_stopped` (gated line) and the `medicine` route.
 */
export default function DoctorHelp() {
  const h = day0.doctorHelp;
  const { route, alreadyStopped } = useApp(programState);
  const stoppedGate = featureOn('recentStopShakesLine');
  const swap = alreadyStopped ? (stoppedGate ? h.stoppedLine : null) : route === 'medicine' ? h.medicineLine : undefined;
  const steps = swap === undefined ? h.steps : h.steps.slice(0, 3);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen
      topBar={<TopBar />}
      footer={
        <>
          <Button title={h.buttons.helpline} icon="phone" onPress={callHelpline} />
          <Button title={h.buttons.clinic} variant="secondary" onPress={() => router.push('/clinics?from=doctor')} />
          <Button title={h.buttons.summary} variant="secondary" onPress={() => router.push('/doctor-summary')} />
          <Button title={h.buttons.back} variant="ghost" onPress={close} />
        </>
      }
    >
      <Title>{h.title}</Title>
      <Txt variant="bodyLarge">{h.intro}</Txt>
      <Paragraphs lines={steps} variant="body" numbered />
      {swap === undefined ? <Txt variant="bodyStrong">{h.end}</Txt> : swap ? <Txt variant="bodyStrong">{swap}</Txt> : null}
    </Screen>
  );
}
