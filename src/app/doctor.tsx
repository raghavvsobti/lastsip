import { router } from 'expo-router';
import { useEffect, useState } from 'react';

import { Button } from '@/components/button';
import { Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title } from '@/components/text';
import { day0 } from '@/content';
import { useApp } from '@/store';
import { actions } from '@/store/actions';
import { programState } from '@/store/derived';

/**
 * "I have seen a doctor" confirm screen (0.4b, 7.0a). Day 7 opens only after
 * "Yes, I have a plan".
 */
export default function DoctorConfirm() {
  const c = day0.seeDoctor.confirm;
  const { pregnancy } = useApp(programState);
  // pregnant_stop_now opens Day 7 after "I have seen a doctor" only: she has already stopped.
  const stopNow = pregnancy === 'pregnant_stop_now';
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(stopNow ? 'yes' : null);
  useEffect(() => {
    if (stopNow) actions.doctorSeen();
  }, [stopNow]);
  return (
    <Screen
      topBar={<TopBar />}
      footer={
        answer === 'yes' ? (
          <Button title={day0.safeToContinue.button} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
        ) : answer === 'no' ? (
          <>
            <Button
              title={c.afterNoButtons.plan}
              onPress={() => {
                actions.doctorPlanConfirmed();
                setAnswer('yes');
              }}
            />
            <Button title={c.afterNoButtons.clinic} variant="secondary" onPress={() => router.push('/clinics')} />
          </>
        ) : (
          <>
            <Button
              title={c.yes}
              onPress={() => {
                actions.doctorPlanConfirmed();
                setAnswer('yes');
              }}
            />
            <Button
              title={c.no}
              variant="secondary"
              onPress={() => {
                actions.doctorSeen();
                setAnswer('no');
              }}
            />
          </>
        )
      }
    >
      <Title>{stopNow ? c.afterYes : c.text}</Title>
      {answer === 'yes' && !stopNow ? <Reply tone="win" text={c.afterYes} /> : null}
      {answer === 'no' ? <Reply text={c.afterNo} /> : null}
    </Screen>
  );
}
