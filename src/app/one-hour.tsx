import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Slider } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title } from '@/components/text';
import { exercises } from '@/content';
import { fill } from '@/logic/copy';
import { getState } from '@/store';
import { exercise } from '@/store/actions';
import { exerciseVars } from '@/screens/exercises/common';

/** "One hour in" (Day 2 evening push): one slider, saved to beliefTest.actual1h. */
export default function OneHour() {
  const B = exercises.beliefTest;
  const [value, setValue] = useState<number | null>(getState().beliefTest?.actual1h ?? null);
  const vars = exerciseVars(getState());
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen
      topBar={<TopBar mode="close" onLeave={back} />}
      footer={
        <Button
          title={exercises.diary.d4.save}
          disabled={value === null}
          onPress={() => {
            exercise.patch((s) => ({ beliefTest: { belief: s.beliefTest?.belief ?? 'relax', ...s.beliefTest, actual1h: value } }));
            back();
          }}
        />
      }
    >
      <Title>{B.oneHour.title}</Title>
      <Slider label={fill(B.oneHour.question, vars)} ends={B.predict.ends} value={value} onChange={setValue} />
    </Screen>
  );
}
