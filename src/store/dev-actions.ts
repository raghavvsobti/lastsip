/**
 * Developer-only state changes (EXPO_PUBLIC_DEV_TOOLS builds). They let testers
 * reach any day without waiting 12 hours, and fake the days-free counter.
 */
import type { ProgramDay } from '@/logic/program';
import { DAY, HOUR } from '@/logic/time';

import { getState, replaceState, resetState, setState } from './index';
import { initialState } from './state';

const days = (n: number) => Array.from({ length: n }, (_, i) => i as ProgramDay);

export const devActions = {
  /**
   * Opens one locked day (5-tap shortcut), with its diary and check-in screens. Seeds one
   * diary entry for the day before (so D.5 to D.7 are testable) and never sets a task status.
   */
  openDay(day: ProgramDay) {
    setState((s) => {
      const seeded = day >= 1 && !s.diary.some((e) => e.id === `dev-${day}`);
      const at = Date.now() - DAY - (8 - day) * HOUR;
      return {
        program: { ...s.program, devOpened: [...new Set([...(s.program.devOpened ?? []), day])] },
        diary: seeded ? [...s.diary, { id: `dev-${day}`, loggedAt: at, drank: true, drinkTypes: ['beer'], count: 3, firstDrinkAt: '19:00', where: 'home', withWhom: ['alone'], moodBefore: 5, moodMorning: 5, morningFlags: ['none'] }] : s.diary,
      };
    });
  },

  /** Keeps consent and Day 0 answers, clears Days 1 to 7 and everything after. */
  resetProgress() {
    const s = getState();
    const fresh = initialState();
    replaceState({
      ...fresh,
      consentAt: s.consentAt,
      themeId: s.themeId,
      audit: s.audit,
      safety: s.safety,
      alreadyStopped: s.alreadyStopped,
      stopDate: s.stopDate,
      mood: s.mood,
      doctor: s.doctor,
      doctorPlan: s.doctorPlan,
      plan: { day7Date: s.plan.day7Date, lessonTime: s.plan.lessonTime },
      reasons: s.reasons,
      numbers: s.numbers,
      contact: s.contact,
      settings: s.settings,
      program: { completedAt: s.program.completedAt[0] !== undefined ? { 0: s.program.completedAt[0] } : {}, stepReached: {} },
    });
  },

  clearOnboarding() {
    resetState();
  },

  /** Marks Days 0 to day-1 done (more than 12 hours ago) so `day` is open now. */
  jumpTo(day: ProgramDay) {
    const now = Date.now();
    const completedAt: Partial<Record<ProgramDay, number>> = {};
    days(day).forEach((d, i) => {
      completedAt[d] = now - (day - i + 1) * 13 * HOUR;
    });
    setState((s) => ({
      program: { completedAt, stepReached: {}, devOpened: [], courseFinishedAt: completedAt[7] },
      freeSince: day > 7 ? s.freeSince : undefined,
    }));
  },

  /** Moves the last finished day back so the next day is open now. */
  passWait() {
    setState((s) => {
      const done = Object.entries(s.program.completedAt).map(([d, t]) => [Number(d), t as number] as const);
      if (!done.length) return {};
      const [lastDay] = done.reduce((a, b) => (b[0] > a[0] ? b : a));
      return { program: { ...s.program, completedAt: { ...s.program.completedAt, [lastDay]: Date.now() - 13 * HOUR } } };
    });
  },

  /** Finishes Days 0 to 7 and sets the counter to `n` days free. */
  fakeDaysFree(n: number) {
    const now = Date.now();
    const freeSince = now - n * DAY - 1000;
    const completedAt: Partial<Record<ProgramDay, number>> = {};
    days(8).forEach((d, i) => {
      completedAt[d] = freeSince - (7 - i) * 13 * HOUR;
    });
    setState({
      program: { completedAt, stepReached: {}, devOpened: [], courseFinishedAt: completedAt[7] },
      promise: { signedAt: freeSince, signature: 'M0 0' },
      freeSince,
      bankedFreeDays: 0,
      bestStreakDays: n,
      milestonesSeen: [],
    });
  },
};
