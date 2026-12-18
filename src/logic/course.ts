/**
 * Course visibility. The Day 1 to 7 course and the Progress and Tools tabs are tied to one fact:
 * Day 7 is complete (program.completedAt[7]). A slip redo of Days 6 and 7 clears that fact, so the
 * course (and its lessons) open again exactly as before.
 */
export type CourseProgram = { completedAt: Partial<Record<number, number>> };

/** True once Day 7 is complete: Progress and Tools tabs show, the course is hidden. */
export function courseFinished(program: CourseProgram): boolean {
  return program.completedAt[7] !== undefined;
}

/** Tabs shown by the bottom bar. Progress and Tools only after Day 7. */
export function visibleTabs(program: CourseProgram): ('index' | 'progress' | 'community' | 'tools' | 'profile')[] {
  return courseFinished(program) ? ['index', 'progress', 'community', 'tools', 'profile'] : ['index', 'community', 'profile'];
}
