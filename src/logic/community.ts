/** Community stories: the launch rule, the stage filters and the "For me" order. */

export type Stage = 'week1' | 'month1' | 'month6' | 'year' | 'never';
export const STAGES: readonly Stage[] = ['week1', 'month1', 'month6', 'year', 'never'];

export interface Story {
  id: string;
  /** First name or initial. */
  name: string;
  stage: Stage;
  /** Whole years free, for the "[N] years" label (stage `year`). */
  years?: number;
  text: string;
  /** Labelled "From our team": staff or volunteers who stopped, with consent. */
  fromTeam?: boolean;
  helped: number;
}

export const MIN_STORIES = 16;
export const MIN_PER_STAGE = 3;

/** Community goes live only with at least 16 real stories, at least 3 in each stage filter. */
export function communityLive(stories: readonly Story[]): boolean {
  return stories.length >= MIN_STORIES && STAGES.every((s) => stories.filter((x) => x.stage === s).length >= MIN_PER_STAGE);
}

/** Where the reader is, by days free in the current run. */
export function readerStage(freeDays: number, neverDrank: boolean): Stage {
  if (neverDrank) return 'never';
  if (freeDays < 30) return 'week1';
  if (freeDays < 180) return 'month1';
  if (freeDays < 365) return 'month6';
  return 'year';
}

/** "For me" shows stories one stage ahead of the reader first, then the reader's own stage, then the rest. */
export function forMe(stories: readonly Story[], reader: Stage): Story[] {
  const order: Stage[] = ['week1', 'month1', 'month6', 'year'];
  const i = order.indexOf(reader);
  const ahead = i >= 0 ? order[Math.min(i + 1, order.length - 1)] : reader;
  const rank = (s: Story) => (s.stage === ahead ? 0 : s.stage === reader ? 1 : 2);
  return [...stories].sort((a, b) => rank(a) - rank(b));
}

/** A filter with no stories shows the empty line and the stories from the stages around it. */
export function filterStories(stories: readonly Story[], filter: Stage | 'me', reader: Stage): { list: Story[]; empty: boolean } {
  if (filter === 'me') return { list: forMe(stories, reader), empty: false };
  const own = stories.filter((s) => s.stage === filter);
  if (own.length) return { list: own, empty: false };
  const order: Stage[] = ['week1', 'month1', 'month6', 'year'];
  const i = order.indexOf(filter);
  const around = stories.filter((s) => i >= 0 && Math.abs(order.indexOf(s.stage) - i) === 1);
  return { list: around, empty: true };
}
