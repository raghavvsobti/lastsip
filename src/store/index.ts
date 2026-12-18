/**
 * A small typed store: one JSON state object, kept in memory and written to the
 * local SQLite key-value store on every change. Read it with useApp(selector).
 */
import { useSyncExternalStore } from 'react';

import { cleanRequests } from '@/logic/community-signup';
import { courseFinishedAtFor } from '@/logic/course';
import { emptyAnswers } from '@/logic/safety';

import { resetAgeCheck } from './age-gate';
import { migrateDoctorPlan, migrateMood, migrateSafety } from './migrate';
import { initialExercises, initialState, type AppState, type ExerciseData } from './state';
import { storage } from './storage';

// A failed read must never be mistaken for a fresh install. Block mutations
// until we can recover the original snapshot. Writes can retry the latest
// in-memory snapshot without interrupting SOS or an ongoing exercise.
type Failure = 'load' | 'save' | 'clear';
let failure: Failure | undefined;
let retryClear: (() => void) | undefined;
let state: AppState = hydrate();
const listeners = new Set<() => void>();

function hydrate(): AppState {
  try {
    let raw: string | null;
    try {
      raw = storage.load();
    } catch {
      failure = 'load';
      return initialState();
    }
    if (!raw) return smokeSeed() ?? initialState();
    return normalizeState(JSON.parse(raw) as Partial<AppState>);
  } catch {
    return initialState();
  }
}

/**
 * Turns any saved or synced snapshot (older versions included) into a full state with safe
 * defaults. Used for the local save and for state that comes from the account (src/services/sync.ts).
 */
export function normalizeState(parsed: Partial<AppState>): AppState {
  try {
    const base = initialState();
    if (!parsed || !Number.isFinite(parsed.consentAt) || (parsed.consentAt ?? 0) <= 0) return base;
    // Older installations or partially restored data may lack collections.
    const list = <T>(value?: T[]): T[] => Array.isArray(value) ? value.filter((v) => v != null) : [];
    const legacy = parsed as Partial<AppState> & { route?: unknown; safety?: unknown; doctor?: { seenAt?: number; planConfirmedAt?: number; remindLaterAt?: number; remindLaterCount?: number } };
    const audit = parsed.audit?.answers;
    const { safety, sleepHardWithout } = migrateSafety(legacy.safety, audit, parsed.diaryEscalated);
    const { route: _oldRoute, ...rest } = legacy;
    void _oldRoute;
    const oldDoctor = legacy.doctor;
    return {
      ...base,
      ...rest,
      safety,
      mood: migrateMood(parsed.mood),
      sleep: sleepHardWithout ? { ...parsed.sleep, hardWithout: true } : parsed.sleep,
      doctorPlan: migrateDoctorPlan(parsed.doctorPlan, oldDoctor),
      plan: parsed.plan && typeof parsed.plan === 'object' ? parsed.plan : {},
      bodyChecks: list(parsed.bodyChecks),
      slipLowAt: list(parsed.slipLowAt),
      identity: list(parsed.identity).filter((e) => e && Number.isInteger(e.day)),
      myLines: list(parsed.myLines).filter((v) => typeof v === 'string'),
      goodThingsDaily: list(parsed.goodThingsDaily),
      recheck: list(parsed.recheck),
      firsts: list(parsed.firsts),
      values: list(parsed.values),
      freeSince: Number.isFinite(parsed.freeSince) ? parsed.freeSince : undefined,
      scriptPlays: Number.isSafeInteger(parsed.scriptPlays) ? parsed.scriptPlays! : 0,
      reasons: list(parsed.reasons).filter((v) => typeof v === 'string'),
      triggers: list(parsed.triggers).filter((v) => typeof v === 'string'),
      checkIns: list(parsed.checkIns),
      slips: list(parsed.slips),
      diary: list(parsed.diary),
      crisisOpenedAt: list(parsed.crisisOpenedAt),
      milestonesSeen: list(parsed.milestonesSeen),
      buddy: parsed.buddy ?? base.buddy,
      communityRequests: cleanRequests(parsed.communityRequests),
      program: {
        ...parsed.program,
        completedAt: parsed.program?.completedAt ?? {},
        courseFinishedAt: courseFinishedAtFor({ courseFinishedAt: parsed.program?.courseFinishedAt, completedAt: parsed.program?.completedAt }, Number.isFinite(parsed.freeSince) ? parsed.freeSince : undefined),
        stepReached: parsed.program?.stepReached ?? {},
        devOpened: list(parsed.program?.devOpened),
      },
      settings: {
        ...base.settings,
        ...parsed.settings,
        privateNotifications: parsed.settings?.privateNotifications !== false,
        reminders: { ...base.settings.reminders, ...parsed.settings?.reminders },
      },
      coach: { ...parsed.coach, messages: list(parsed.coach?.messages), ratings: list(parsed.coach?.ratings) },
      doctor: { remindLaterAt: oldDoctor?.remindLaterAt, remindLaterCount: oldDoctor?.remindLaterCount ?? (oldDoctor?.remindLaterAt !== undefined ? 1 : undefined) },
      ...hydrateExercises(parsed),
    };
  } catch {
    return initialState();
  }
}

/** Every exercise field gets a safe default, so saves from before the exercises still load. */
export function hydrateExercises(parsed: Partial<ExerciseData>): ExerciseData {
  const base = initialExercises();
  const list = <T>(value?: T[]): T[] => (Array.isArray(value) ? value.filter((v) => v != null) : []);
  const obj = <T extends object>(value: T | undefined, fallback: T): T => (value && typeof value === 'object' && !Array.isArray(value) ? { ...fallback, ...value } : fallback);
  const optional = <T>(value: T | undefined): T | undefined => (value && typeof value === 'object' && !Array.isArray(value) ? value : undefined);
  const readiness = obj(parsed.readiness, base.readiness);
  const homePlaces = optional(parsed.homePlaces);
  const evening = optional(parsed.evening);
  return {
    readiness: { ...readiness, helpChips: list(readiness.helpChips) },
    readinessHistory: list(parsed.readinessHistory),
    diaryReminderOn: parsed.diaryReminderOn !== false,
    tasks: obj(parsed.tasks, base.tasks),
    triggerMap: list(parsed.triggerMap).map((t) => ({ ...t, when: list(t.when), feeling: list(t.feeling), next: list(t.next) })),
    urgeWait: list(parsed.urgeWait),
    beliefTest: optional(parsed.beliefTest),
    gains: optional(parsed.gains) && { ...parsed.gains!, chips: list(parsed.gains!.chips) },
    worries: list(parsed.worries),
    bodyCheck: list(parsed.bodyCheck),
    supportPerson: optional(parsed.supportPerson) && { ...parsed.supportPerson!, circle: list(parsed.supportPerson!.circle) },
    homePlaces: homePlaces && { ...homePlaces, places: list(homePlaces.places), shoppingList: list(homePlaces.shoppingList) },
    plans: list(parsed.plans),
    events: list(parsed.events),
    evening: evening && { ...evening, slots: list(evening.slots), windDown: list(evening.windDown), setUp: list(evening.setUp) },
    plan24: optional(parsed.plan24),
    urgeSurf: list(parsed.urgeSurf),
    sleepReset: optional(parsed.sleepReset),
    sleepLog: list(parsed.sleepLog),
    thoughts: list(parsed.thoughts),
    interests: list(parsed.interests),
    goodThings: list(parsed.goodThings),
    chains: list(parsed.chains),
    problems: list(parsed.problems),
    proudest: list(parsed.proudest),
    doctorCard: obj(parsed.doctorCard, base.doctorCard),
    skipped: list(parsed.skipped),
    sleepRules: obj(parsed.sleepRules, base.sleepRules),
  };
}

/**
 * Emulator smoke tests only (EXPO_PUBLIC_SMOKE_SEED=1, never set in APKs for people):
 * start as a user who finished Day 0 so every screen behind consent can be opened.
 */
function smokeSeed(): AppState | undefined {
  if (process.env.EXPO_PUBLIC_SMOKE_SEED !== '1') return undefined;
  const now = Date.now();
  const base = initialState();
  return {
    ...base,
    consentAt: now - 2 * 86_400_000,
    audit: { answers: [2, 2, 1], score: 5 },
    safety: { answers: emptyAnswers(), route: 'safe', checkReasons: [], baby: 'none', babyDependent: false },
    mood: { answers: [0, 0, 0, 0], phq2: 0, gad2: 0, score: 0, suicideAnswer: 'not_asked', recheckFreeDay: 28, at: now - 2 * 86_400_000 },
    reasons: ['health'],
    program: { ...base.program, completedAt: { 0: now - 2 * 86_400_000 }, devOpened: [1, 2, 3, 4, 5, 6, 7] },
  };
}

export function getState(): AppState {
  return state;
}

export function setState(update: Partial<AppState> | ((s: AppState) => Partial<AppState>)) {
  if (failure === 'load' || failure === 'clear') return;
  const patch = typeof update === 'function' ? update(state) : update;
  const next = { ...state, ...patch };
  // Once Day 7 is complete the course stays finished, whatever later changes completedAt.
  const finished = courseFinishedAtFor(next.program, undefined);
  replaceState(finished !== next.program.courseFinishedAt ? { ...next, program: { ...next.program, courseFinishedAt: finished } } : next);
}

/** Replaces the whole state (developer tools). */
export function replaceState(next: AppState) {
  if (failure === 'load' || failure === 'clear') return;
  state = next;
  // Preview appearance before consent without creating a record on disk.
  if (next.consentAt === undefined) {
    listeners.forEach((l) => l());
    return;
  }
  try {
    storage.save(JSON.stringify(state));
    failure = undefined;
  } catch {
    failure = 'save';
  }
  listeners.forEach((l) => l());
}

/** Removes everything the user told us (Profile, "Delete my data"). */
export function resetState(onCleared?: () => void, beforeClear?: () => void) {
  resetAgeCheck();
  state = initialState();
  try {
    beforeClear?.();
    storage.clear();
    retryClear = undefined;
    failure = undefined;
  } catch {
    failure = 'clear';
    retryClear = () => resetState(onCleared, beforeClear);
  }
  listeners.forEach((l) => l());
  if (!failure) onCleared?.();
}

export function retryStorage() {
  if (failure === 'clear') retryClear?.();
  else if (failure === 'save') replaceState(state);
  else if (failure === 'load') {
    failure = undefined;
    state = hydrate();
    listeners.forEach((l) => l());
  }
}

export function useStorageFailure() {
  return useSyncExternalStore(subscribe, () => failure);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Lets the sync engine hear every change to the state (src/services/sync.ts). */
export const subscribeStore = subscribe;

/**
 * Subscribes to the store and applies `selector` during render. The snapshot is
 * the state object itself, which only changes on setState, so selectors may
 * safely build new objects.
 */
export function useApp<T>(selector: (s: AppState) => T): T {
  const current = useSyncExternalStore(subscribe, getState);
  return selector(current);
}

export type { AppState } from './state';

// Theme consumers include almost every text node. Observe only the primitive
// selection so a diary update does not invalidate the entire screen.
function themeSnapshot() {
  return state.themeId;
}

export function useStoredThemeId() {
  return useSyncExternalStore(subscribe, themeSnapshot, themeSnapshot);
}
