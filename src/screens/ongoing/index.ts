import type { ComponentType } from 'react';

import { exercises, exercisesE } from '@/content';
import type { OngoingId } from '@/logic/exercises';

import { SleepLog, SleepReset, SleepResult, ThoughtCheck, UrgeSurf, type OngoingProps } from './ongoing-a';
import { FirstAfter, Firsts, RelapsePlan, ValuesCheck } from './ongoing-c';
import { DecisionChain, EventAfter, EventPlanner, GoodThingReview, GoodThings, LookBack, ProblemReview, ProblemSolver } from './ongoing-b';

/** The 8 ongoing exercises and their follow-up screens (morning log, reviews), by route id. */
export const ONGOING_SCREENS: Record<string, ComponentType<OngoingProps>> = {
  'urge-surf': UrgeSurf,
  'sleep-reset': SleepReset,
  'sleep-log': SleepLog,
  'sleep-result': SleepResult,
  'thought-check': ThoughtCheck,
  'good-things': GoodThings,
  'good-thing': GoodThingReview,
  'event-planner': EventPlanner,
  'event-after': EventAfter,
  'decision-chain': DecisionChain,
  'problem-solver': ProblemSolver,
  'problem-review': ProblemReview,
  'look-back': LookBack,
  firsts: Firsts,
  'first-after': FirstAfter,
  'values-check': ValuesCheck,
  'relapse-plan': RelapsePlan,
};

export type { OngoingProps };

export const ONGOING_COPY: Record<OngoingId, { name: string; minutes: string }> = {
  'urge-surf': exercises.urgeSurf,
  'sleep-reset': exercises.sleepReset,
  'thought-check': exercises.thoughtCheck,
  'good-things': exercises.goodThings,
  'event-planner': exercises.eventPlanner,
  'decision-chain': exercises.decisionChain,
  'problem-solver': exercises.problemSolver,
  'look-back': exercises.lookBack,
  firsts: exercisesE.firsts,
  'values-check': exercisesE.valuesCheck,
  'relapse-plan': exercisesE.relapsePlan,
};

export const ONGOING_ICONS = {
  'urge-surf': 'wind',
  'sleep-reset': 'bed',
  'thought-check': 'bulb',
  'good-things': 'star',
  'event-planner': 'calendar',
  'decision-chain': 'award',
  'problem-solver': 'pen',
  'look-back': 'heart',
  firsts: 'star',
  'values-check': 'heart',
  'relapse-plan': 'shield',
} as const;
