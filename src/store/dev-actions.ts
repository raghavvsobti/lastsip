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
  /** Opens one locked day (5-tap shortcut). */
  openDay(day: ProgramDay) {
    setState((s) => ({ program: { ...s.program, devOpened: [...new Set([...(s.program.devOpened ?? []), day])] } }));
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
      route: s.route,
      doctor: s.doctor,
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
      program: { completedAt, stepReached: {}, devOpened: [] },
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
      program: { completedAt, stepReached: {}, devOpened: [] },
      promise: { signedAt: freeSince, signature: 'M0 0' },
      freeSince,
      bankedFreeDays: 0,
      bestStreakDays: n,
      milestonesSeen: [],
    });
  },
};
