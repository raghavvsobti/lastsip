/** The step context (which optional steps show) from the stored state. */
import { programState, stopDaysAgo } from '@/store/derived';
import type { AppState } from '@/store/state';

import { stepContext, type StepContext } from './steps';

export function lessonContext(s: AppState): StepContext {
  const p = programState(s);
  return stepContext(s, p.pregnancy, { route: p.route, oldStop: Boolean(s.alreadyStopped) && (stopDaysAgo(s) ?? 0) >= 8 });
}
