/**
 * Craving script rotation. Versions A, B and C rotate so the scripts stay fresh.
 * Script 1 adds Version D from day 30 and Version E from day 90 (days free).
 * Script timing: about 130 spoken words per minute, plus the written pauses.
 */
export interface VersionLike {
  script: number;
  version: string;
  unlockDay: number;
}

export function availableVersions<T extends VersionLike>(all: readonly T[], script: number, daysFree: number): T[] {
  return all.filter((v) => v.script === script && v.unlockDay <= daysFree);
}

/** Picks a version for the given rotation counter (for example the day number or the play count). */
export function pickVersion<T extends VersionLike>(all: readonly T[], script: number, daysFree: number, counter: number): T {
  const options = availableVersions(all, script, daysFree);
  if (!options.length) throw new Error(`No versions for script ${script}`);
  // Newly unlocked versions (D at day 30, E at day 90) play first on the day they open.
  const fresh = options.filter((v) => v.unlockDay > 0 && v.unlockDay === daysFree);
  if (fresh.length) return fresh[fresh.length - 1];
  return options[((counter % options.length) + options.length) % options.length];
}

export const WORDS_PER_MINUTE = 130;

export function speechSeconds(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return (words / WORDS_PER_MINUTE) * 60;
}

export function scriptSeconds(lines: readonly { segments: readonly { text: string; pauseAfter: number }[] }[]): number {
  return lines.reduce(
    (sum, l) => sum + l.segments.reduce((s, seg) => s + speechSeconds(seg.text) + seg.pauseAfter, 0),
    0,
  );
}
