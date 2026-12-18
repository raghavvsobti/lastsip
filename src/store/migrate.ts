/**
 * Loads saves from before version 3 (9 yes/no safety answers, the old
 * `route: 'safe' | 'doctor'`, PHQ-2 only, "I have seen a doctor" / "Yes, I have a plan").
 *
 * Mapping (content/full_scripts_v3.md, 0.3 dev note, and section 7.8):
 * old Q2 -> S1, Q3 -> S2, Q5 -> S4, Q6 -> S6, Q7 -> S7, Q8 -> S8, Q9 -> S9 (S9b not asked).
 * Old Q1 and Q4 are gone (Q4 sets `sleep.hardWithout`). S3 and S5 were not asked.
 * Old Q6 did not say which condition: it maps to liver, heart and mental (the safest
 * reading: liver means a no-drink Day 7). Old Q7 ("pregnant, or trying") maps to
 * pregnant, the flag those users already saw. Users on the old dependence route
 * (Q1 to Q5, AUDIT-C 8+, "10 or more" or D.5) keep `withdrawal`; everyone else is
 * re-run through the version 3 table. A confirmed doctor's plan becomes option 4
 * ("It's safe for me to stop on my own"), which opened Day 7 "when you reach it".
 */
import type { AuditAnswers } from '@/logic/audit';
import type { DoctorPlan } from '@/logic/day7';
import { babyOf, checkReasons, emptyAnswers, routeFor, type SafetyAnswers, type SafetyInput } from '@/logic/safety';

import type { MoodRecord, SafetyRecord } from './state';

/** The version 2 dependence rule: Q1 to Q5 Yes, AUDIT-C 8 or more, "10 or more", or D.5. */
export function legacyDependence(audit: AuditAnswers | undefined, old: readonly boolean[], diaryEscalated?: boolean): boolean {
  const score = audit ? audit[0] + audit[1] + audit[2] : 0;
  return old.slice(0, 5).some(Boolean) || score >= 8 || audit?.[1] === 4 || Boolean(diaryEscalated);
}

export function mapLegacyAnswers(old: readonly boolean[]): SafetyAnswers {
  const q = (n: number) => Boolean(old[n - 1]);
  return {
    ...emptyAnswers(),
    s1: q(2),
    s2: q(3),
    s3: 'notAsked',
    s4: q(5),
    s5: false,
    s6: q(6) ? ['liver', 'heart', 'mental'] : [],
    s7: q(7) ? ['pregnant'] : [],
    s8: q(8),
    s8b: false,
    s9: q(9),
    s9b: 'notAsked',
  };
}

export function safetyRecord(input: SafetyInput): SafetyRecord {
  return {
    answers: input.answers,
    route: routeFor(input),
    checkReasons: checkReasons(input),
    baby: babyOf(input.answers),
    babyDependent: routeFor(input) === 'withdrawal' && babyOf(input.answers) !== 'none',
    ...(input.legacyDependence ? { legacyDependence: true } : {}),
  };
}

function isAnswers(v: unknown): v is SafetyAnswers {
  return Boolean(v) && typeof v === 'object' && Array.isArray((v as SafetyAnswers).s6) && Array.isArray((v as SafetyAnswers).s7);
}

/** `safety` from any save: a version 3 record, or the old 9 answers. */
export function migrateSafety(raw: unknown, audit: AuditAnswers | undefined, diaryEscalated?: boolean): { safety?: SafetyRecord; sleepHardWithout?: boolean } {
  if (Array.isArray(raw)) {
    const old = raw.map(Boolean);
    const answers = mapLegacyAnswers(old);
    const legacy = legacyDependence(audit, old, diaryEscalated);
    return { safety: safetyRecord({ audit, answers, diaryEscalated, legacyDependence: legacy || undefined }), sleepHardWithout: Boolean(old[3]) || undefined };
  }
  if (raw && typeof raw === 'object' && isAnswers((raw as SafetyRecord).answers)) {
    const r = raw as SafetyRecord;
    return { safety: { ...safetyRecord({ audit, answers: { ...emptyAnswers(), ...r.answers }, diaryEscalated, legacyDependence: r.legacyDependence }) } };
  }
  return {};
}

/** Version 2 mood saves had two answers and a PHQ-2 `score`. */
export function migrateMood(raw: unknown): MoodRecord | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const m = raw as Partial<MoodRecord> & { answers?: number[]; score?: number; at?: number };
  const answers = Array.isArray(m.answers) ? m.answers.filter((n) => Number.isInteger(n)) : [];
  const phq2 = Number.isFinite(m.phq2) ? m.phq2! : (answers[0] ?? 0) + (answers[1] ?? 0);
  const gad2 = Number.isFinite(m.gad2) ? m.gad2! : (answers[2] ?? 0) + (answers[3] ?? 0);
  return {
    answers,
    phq2,
    gad2,
    score: phq2,
    suicideAnswer: m.suicideAnswer ?? 'not_asked',
    recheckFreeDay: Number.isFinite(m.recheckFreeDay) ? m.recheckFreeDay! : 28,
    at: Number.isFinite(m.at) ? m.at! : 0,
  };
}

/** Old `doctor.planConfirmedAt` becomes option 4; old `seenAt` counts as "talked to a doctor". */
export function migrateDoctorPlan(rawPlan: unknown, oldDoctor: { seenAt?: number; planConfirmedAt?: number } | undefined): DoctorPlan {
  if (rawPlan && typeof rawPlan === 'object') return rawPlan as DoctorPlan;
  const plan: DoctorPlan = {};
  if (oldDoctor?.planConfirmedAt !== undefined) {
    plan.outcome = 'safeAlone';
    plan.at = oldDoctor.planConfirmedAt;
  }
  const talked = oldDoctor?.seenAt ?? oldDoctor?.planConfirmedAt;
  if (talked !== undefined) plan.talkedAt = talked;
  return plan;
}
