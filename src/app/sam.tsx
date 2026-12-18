import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Screen, TopBar } from '@/components/screen';
import { VideoExercise } from '@/components/video-exercise';
import { generated, later } from '@/content';
import type { VideoId } from '@/content/generated-modules';
import { getState } from '@/store';
import { videoContextOf } from '@/store/derived';

/** Slip 2 option index "A lot, on more than one day". */
const SLIP_A_LOT = 2;

/**
 * S.6 Sam's slip, from Slip 5 (`?from=slip`) and from the Day 30 card (`?from=day30`).
 * - Slip flow: the full cut (button opens Slip 4b), or the heavy cut after "A lot, on more than one day"
 *   (ends on the doctor card, button "Find a doctor").
 * - Day 30: scene 10 is "Tonight: check this thought"; the button opens Thought check with its first chip selected.
 * Files: src/logic/videos.ts. If a cut is not on the device and cannot be streamed, the transcript shows.
 */
export default function Sam() {
  const { from } = useLocalSearchParams<{ from?: string }>();
  const S = later.sam;
  const [id] = useState<VideoId>(() => {
    if (from === 'day30') return 'samsSlipDay30';
    return getState().slips.at(-1)?.amount === SLIP_A_LOT ? 'samsSlipHeavy' : 'samsSlip';
  });
  const [context] = useState(() => videoContextOf(getState()));
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const next = () => {
    if (id === 'samsSlipDay30') router.replace('/ongoing/thought-check?item=first');
    else if (id === 'samsSlipHeavy') router.replace('/doctor-summary');
    else router.replace('/slip?step=plan');
  };
  const button = id === 'samsSlipDay30' ? S.day30Button : id === 'samsSlipHeavy' ? generated.videoCopies.samsSlipHeavy.button : S.slipButton;
  return (
    <Screen topBar={<TopBar mode="close" onLeave={close} />} footer={<Button title={button} onPress={next} />}>
      <VideoExercise id={id} context={context} vars={{}} onDone={next} hideDone />
    </Screen>
  );
}
