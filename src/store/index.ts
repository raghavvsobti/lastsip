/**
 * A small typed store: one JSON state object, kept in memory and written to the
 * local SQLite key-value store on every change. Read it with useApp(selector).
 */
import { useSyncExternalStore } from 'react';

import { initialState, type AppState } from './state';
import { storage } from './storage';

let state: AppState = hydrate();
const listeners = new Set<() => void>();

function hydrate(): AppState {
  try {
    const raw = storage.load();
    if (!raw) return initialState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const base = initialState();
    return {
      ...base,
      ...parsed,
      program: { ...base.program, ...parsed.program },
      settings: {
        ...base.settings,
        ...parsed.settings,
        reminders: { ...base.settings.reminders, ...parsed.settings?.reminders },
      },
      coach: { ...base.coach, ...parsed.coach },
      doctor: { ...base.doctor, ...parsed.doctor },
    };
  } catch {
    return initialState();
  }
}

export function getState(): AppState {
  return state;
}

export function setState(update: Partial<AppState> | ((s: AppState) => Partial<AppState>)) {
  const patch = typeof update === 'function' ? update(state) : update;
  state = { ...state, ...patch };
  storage.save(JSON.stringify(state));
  listeners.forEach((l) => l());
}

/** Removes everything the user told us (Profile, "Delete my data"). */
export function resetState() {
  storage.clear();
  state = initialState();
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useApp<T>(selector: (s: AppState) => T): T {
  return useSyncExternalStore(subscribe, () => selector(state));
}

export type { AppState } from './state';
