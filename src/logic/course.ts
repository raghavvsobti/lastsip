/**
 * Course visibility. "Once done, it's done": the first time Day 7 completes, `program.courseFinishedAt`
 * is stored and never cleared. The Progress and Tools tabs, the Tools-on-Profile fallback, the
 * Community join gate and the course redirects all read that fact, never completedAt[7]. A slip redo of
 * Days 6 and 7 clears completedAt[6] and [7] for the safety rules only; it neither hides the tabs nor
 * brings the Day 1 to 7 course back on Home.
 */
export type CourseProgram = { courseFinishedAt?: number };

/** True once Day 7 has been completed even once. */
export function courseFinished(program: CourseProgram): boolean {
  return program.courseFinishedAt !== undefined;
}

/**
 * The stored course-finished time for a program. Keeps an existing value; otherwise sets it when Day 7
 * is done, or (old saves) when the user already has a counter running (`freeSince`).
 */
export function courseFinishedAtFor(
  program: { courseFinishedAt?: unknown; completedAt?: Partial<Record<number, number>> },
  freeSince?: number,
): number | undefined {
  const kept = program.courseFinishedAt;
  if (typeof kept === 'number' && Number.isFinite(kept)) return kept;
  const d7 = program.completedAt?.[7];
  if (typeof d7 === 'number' && Number.isFinite(d7)) return d7;
  if (typeof freeSince === 'number' && Number.isFinite(freeSince)) return freeSince;
  return undefined;
}

/** Day and lesson deep links: after the course only Days 6 and 7 open, and only during a slip redo. */
export function courseRouteOpen(program: CourseProgram, day: number, slipRedo: boolean | undefined): boolean {
  if (!courseFinished(program)) return true;
  return Boolean(slipRedo) && (day === 6 || day === 7);
}

/** Tabs shown by the bottom bar. Progress and Tools after Day 7, for good. */
export function visibleTabs(program: CourseProgram): ('index' | 'progress' | 'community' | 'tools' | 'profile')[] {
  return courseFinished(program) ? ['index', 'progress', 'community', 'tools', 'profile'] : ['index', 'community', 'profile'];
}
