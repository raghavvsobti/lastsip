/**
 * Doctor summary lines, built on the device only (never sent anywhere).
 * Rows without data (an old stop has no AUDIT-C) are left out.
 */
import { day0 } from '@/content';
import { fill } from '@/logic/copy';
import { CONDITIONS, BABY_TICKS, S3_OPTIONS, emptyAnswers } from '@/logic/safety';
import type { AppState } from '@/store/state';

const S = day0.doctorSummary;
const Q = day0.safetyCheck;

/** Every Yes answer and ticked box from S1 to S9b, in plain words (the question or box text). */
export function safetyYesWords(s: Pick<AppState, 'safety'>): string[] {
  const a = { ...emptyAnswers(), ...s.safety?.answers };
  const out: string[] = [];
  if (a.s1) out.push(Q.questions.s1);
  if (a.s2) out.push(Q.questions.s2);
  if (a.s3 === 'symptoms' || a.s3 === 'longTime') out.push(Q.s3Options[S3_OPTIONS.indexOf(a.s3)]);
  if (a.s4) out.push(Q.questions.s4);
  if (a.s5) out.push(Q.questions.s5);
  CONDITIONS.forEach((c, i) => a.s6.includes(c) && out.push(Q.s6Options[i]));
  BABY_TICKS.forEach((b, i) => a.s7.includes(b) && out.push(Q.s7Options[i]));
  if (a.s8) out.push(Q.questions.s8);
  if (a.s8b) out.push(Q.questions.s8b);
  if (a.s9) out.push(Q.questions.s9);
  if (a.s9b === true) out.push(Q.questions.s9b);
  return out;
}

export function doctorSummaryLines(s: AppState, formatDate: (d: string) => string): string[] {
  const a = { ...emptyAnswers(), ...s.safety?.answers };
  const lines: string[] = [];
  const audit = s.audit?.answers;
  if (audit) {
    lines.push(fill(S.rows.audit, { score: s.audit!.score }));
    lines.push(fill(S.rows.perDay, { '0.2 Q2 answer': day0.auditC.questions[1].options[audit[1]] }));
  }
  if (s.numbers) lines.push(fill(S.rows.perWeek, { 'drinks per week': s.numbers.drinksPerWeek }));
  if (audit) lines.push(fill(S.rows.days, { '0.2 Q1 answer': day0.auditC.questions[0].options[audit[0]] }));
  const s3 = a.s3 === 'notAsked' ? 'Not asked' : Q.s3Options[S3_OPTIONS.indexOf(a.s3)];
  lines.push(fill(S.rows.twoDays, { 'S3 answer, or "Not asked"': s3 }));
  const yes = safetyYesWords(s);
  if (yes.length) lines.push(fill(S.rows.safety, { 'every Yes answer and ticked box from S1 to S9b, in plain words': yes.join(' / ') }));
  if (s.mood) {
    // Two [score] placeholders: PHQ-2 first, then GAD-2.
    const [phq, gad] = S.rows.mood.split('Worry (GAD-2)');
    lines.push(`${fill(phq, { score: s.mood.phq2 })}Worry (GAD-2)${fill(gad, { score: s.mood.gad2 })}`);
  }
  const date = s.plan.day7Date ?? (s.doctorPlan.date || null);
  lines.push(fill(S.rows.stopDay, { 'date, or "Not set"': date ? formatDate(date) : 'Not set' }));
  return lines;
}
