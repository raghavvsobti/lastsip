/**
 * The Day 28 check (repeated at Day 84): mood, GAD-2, the suicide question, AUDIT-C for the last
 * 4 weeks, side by side with Day 0. Pure functions, covered by Jest. Copy lives in later.day28.
 */
import { gad2Score, phq2Score, showsSuicideQuestion } from './safety';

/** Q5 never means Q6 and Q7 are skipped and score 0. */
export function drinkingAnswers(q5: number, q6: number | null, q7: number | null): [number, number, number] {
  if (q5 === 0) return [0, 0, 0];
  return [q5, q6 ?? 0, q7 ?? 0];
}

/** AUDIT-C for the last 4 weeks (0 to 12). */
export const drinkingScore = (a: readonly [number, number, number]) => a[0] + a[1] + a[2];

/** Slip flow opens after the results when Q5 is "2 to 3 times a week" or more, or Q7 is "Once a week" or more. */
export const opensSlipFlow = (q5: number, q7: number | null) => q5 >= 3 || (q7 ?? 0) >= 3;

export const moodScores = (a: readonly number[]) => ({ phq2: phq2Score(a[0], a[1]), gad2: gad2Score(a[2], a[3]) });

/** The suicide question follows Question 2 when Questions 1 and 2 add up to 3 or more. */
export const asksSuicide = (a: readonly number[]) => showsSuicideQuestion(phq2Score(a[0], a[1]));

/** The mood line shows when low mood or worry is still 3 or more. */
export const showsMoodLine = (phq2: number, gad2: number) => phq2 >= 3 || gad2 >= 3;

export type CheckKind = 28 | 84;

/** Results table: the Day 0 column ("Not asked" when Day 0 pre-dates the question), an optional Day 28 column, and Today. */
export function resultsColumns(i: {
  kind: CheckKind;
  day0: { audit?: number; phq2?: number; gad2?: number };
  day28?: { audit: number; phq2: number; gad2: number };
  today: { audit: number; phq2: number; gad2: number };
  notAsked: string;
}) {
  const cell = (n: number | undefined) => (n === undefined ? i.notAsked : String(n));
  const pick = (k: 'audit' | 'phq2' | 'gad2') => ({
    day0: cell(i.day0[k]),
    day28: i.kind === 84 ? (i.day28 ? String(i.day28[k]) : i.notAsked) : undefined,
    today: String(i.today[k]),
  });
  return { audit: pick('audit'), phq2: pick('phq2'), gad2: pick('gad2') };
}

/** Which reply under the table: zero today, or "thanks for being honest" with the three buttons. */
export const drinkingReply = (todayAudit: number): 'zero' | 'some' => (todayAudit === 0 ? 'zero' : 'some');

/** The doctor card shows once, and only when the mood line is on and it has not shown before. */
export const showsDoctorLine = (phq2: number, gad2: number, alreadyShown: boolean) => showsMoodLine(phq2, gad2) && !alreadyShown;

/** The day-28 lookup is "the Day 28 column" when this is the 84-day check: the earlier recheck from source 'day28'. */
export function earlierCheck(recheck: readonly { phq2: number; gad2: number; auditC: number; source: string }[]) {
  const r = [...recheck].reverse().find((x) => x.source === 'day28');
  return r ? { audit: r.auditC, phq2: r.phq2, gad2: r.gad2 } : undefined;
}
