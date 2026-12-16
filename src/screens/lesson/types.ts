import type { ProgramDay } from '@/logic/program';

import type { Step } from './steps';

export interface StepProps {
  day: ProgramDay;
  step: Step;
  /** Go to the next step (or finish the day). */
  onNext: () => void;
  /** Leave the lesson and go back to Home. Progress is kept. */
  onExit: () => void;
}
