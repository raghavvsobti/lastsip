/**
 * Feature flags and hard gates that stay OFF until the medical advisor (or the owner)
 * signs them off (content/exercises_integration_v2.md section 7.6). Developer builds
 * (EXPO_PUBLIC_DEV_TOOLS) may switch a flag on for testing with
 * EXPO_PUBLIC_FEATURES=normsCard,thirtyDayPromise,... Production builds never can.
 */
import { devToolsEnabled } from '@/logic/dev-unlock';

export type FeatureFlag =
  /** 0.6r Your week in numbers. */
  | 'normsCard'
  /** 0.4d (and 0.4b-help) line "Don't drink to ease the shakes. Call a doctor first." */
  | 'recentStopShakesLine'
  /** 7.4a sentence "This held for people who slipped during the month too." */
  | 'deVisserSecondSentence'
  /** 7.4 link "I'm not sure about forever", 7.4a and the "Your 30 days" card (owner decision). */
  | 'thirtyDayPromise';

export const FEATURE_DEFAULTS: Readonly<Record<FeatureFlag, boolean>> = {
  normsCard: false,
  recentStopShakesLine: false,
  deVisserSecondSentence: false,
  thirtyDayPromise: false,
};

export function featureOn(flag: FeatureFlag, env: { devTools?: string; features?: string } = { devTools: process.env.EXPO_PUBLIC_DEV_TOOLS, features: process.env.EXPO_PUBLIC_FEATURES }): boolean {
  if (FEATURE_DEFAULTS[flag]) return true;
  if (!devToolsEnabled(env.devTools)) return false;
  return (env.features ?? '').split(',').map((s) => s.trim()).includes(flag);
}

/**
 * Hard gate: the UAE share of adults who did not drink in the past year (0.2r, 0.6r).
 * Never render the UAE line while this is empty.
 */
export const UAE_NON_DRINKER_FIGURE = '';
export const showsUaeLine = (figure: string = UAE_NON_DRINKER_FIGURE) => figure.trim().length > 0;
