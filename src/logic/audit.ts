/**
 * Day 0 risk rules: AUDIT-C scoring (screen 0.2) and safety routing (0.3 -> 0.4a / 0.4b).
 *
 * AUDIT-C: three questions scored 0-4 each by option index (total 0-12).
 * Bands 0-2, 3-7, 8-12. Cut-off of 3 for everyone (the app does not ask sex).
 * Nine safety questions (7 is pregnancy, 8 medicine, 9 other drugs). Route to 0.4b ("See a doctor first") when ANY safety answer is Yes, OR the
 * score is 8 or more, OR question 2 is "10 or more" (index 4). Otherwise 0.4a.
 */
export type AuditAnswers = readonly [number, number, number];
export type AuditBand = 'low' | 'medium' | 'high';
export type SafetyRoute = 'safe' | 'doctor';

export const TEN_OR_MORE_INDEX = 4;
export const SAFETY_QUESTION_COUNT = 9;
/** Question 8 (medicine for sleep, anxiety or strong pain) adds an extra line on 0.4b. */
export const PREGNANCY_MEDICINE_QUESTION = 7;

function assertOption(i: number) {
  if (!Number.isInteger(i) || i < 0 || i > 4) throw new RangeError(`AUDIT-C answer out of range: ${i}`);
}

/** Question 1 "Never": the user is told LastSip is for people who want to stop. */
export function isNonDrinker(q1: number): boolean {
  return q1 === 0;
}

export function auditScore(answers: AuditAnswers): number {
  answers.forEach(assertOption);
  return answers[0] + answers[1] + answers[2];
}

export function auditBand(score: number): AuditBand {
  if (score <= 2) return 'low';
  if (score <= 7) return 'medium';
  return 'high';
}

export function safetyRoute(answers: AuditAnswers, safety: readonly boolean[]): SafetyRoute {
  if (safety.length !== SAFETY_QUESTION_COUNT) {
    throw new RangeError(`Expected ${SAFETY_QUESTION_COUNT} safety answers, got ${safety.length}`);
  }
  const anyYes = safety.some(Boolean);
  const score = auditScore(answers);
  const tenOrMore = answers[1] === TEN_OR_MORE_INDEX;
  return anyYes || score >= 8 || tenOrMore ? 'doctor' : 'safe';
}

export function showsPregnancyMedicineLine(safety: readonly boolean[]): boolean {
  return Boolean(safety[PREGNANCY_MEDICINE_QUESTION]);
}

/** Age gate for screen 0.0a: 18 or over on `now`. */
export function isAdult(dob: { day: number; month: number; year: number }, now: Date): boolean {
  const { day, month, year } = dob;
  const valid = new Date(year, month - 1, day);
  if (valid.getFullYear() !== year || valid.getMonth() !== month - 1 || valid.getDate() !== day) {
    throw new RangeError('Invalid date of birth');
  }
  if (valid.getTime() > now.getTime()) throw new RangeError('Date of birth is in the future');
  let age = now.getFullYear() - year;
  const hadBirthday = now.getMonth() > month - 1 || (now.getMonth() === month - 1 && now.getDate() >= day);
  if (!hadBirthday) age -= 1;
  return age >= 18;
}
