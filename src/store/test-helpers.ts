/** Builds a stored safety record for tests (version 3). */
import type { AuditAnswers } from '@/logic/audit';
import { emptyAnswers, type SafetyAnswers } from '@/logic/safety';

import { safetyRecord } from './migrate';
import type { SafetyRecord } from './state';

export function safetyFor(answers: Partial<SafetyAnswers> = {}, audit: AuditAnswers = [2, 2, 1]): SafetyRecord {
  return safetyRecord({ audit, answers: { ...emptyAnswers(), s1: false, s2: false, ...answers } });
}

/** A `withdrawal` record (S1, a morning drink). */
export const WITHDRAWAL = (): SafetyRecord => safetyFor({ s1: true }, [1, 0, 0]);
/** `pregnant_stop_now` on the `safe` route. */
export const PREGNANT = (): SafetyRecord => safetyFor({ s7: ['pregnant'] }, [1, 0, 0]);
export const SAFE = (): SafetyRecord => safetyFor({}, [2, 2, 1]);
