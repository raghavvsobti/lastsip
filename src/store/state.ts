/**
 * The whole app state. Stored locally only (expo-sqlite key-value store).
 * Nothing here ever leaves the device.
 */
import type { AuditAnswers, SafetyRoute } from '@/logic/audit';
import type { CheckInRecord } from '@/logic/checkin';
import type { ProgramDay } from '@/logic/program';

export type Voice = 'female' | 'male' | 'mine';

export interface ChatMessage {
  id: string;
  from: 'me' | 'coach' | 'system';
  text: string;
  at: number;
}

export interface Numbers {
  drinksPerWeek: number;
  costPerDrink: number;
  /** "HH:MM" 24 h */
  drinkingTime: string;
  wakeTime: string;
  bedTime: string;
}

export interface DiaryRecord {
  id: string;
  loggedAt: number;
  drank: boolean;
  drinkTypes?: string[];
  count?: number;
  firstDrinkAt?: string;
  where?: string;
  withWhom?: string[];
  moodBefore?: number;
  moodMorning?: number;
  morningFlags?: string[];
}

export type TaskId = 'count_tonight' | 'wait_10' | 'morning_test' | 'tell_one' | 'clear_one' | 'first_af_drink' | 'set_up_tomorrow' | 'first_24h';
export type TaskStatus = 'yes' | 'partly' | 'not_yet' | 'skipped';

export interface TaskRecord {
  id: TaskId;
  status: TaskStatus;
  answeredAt: number;
  carriedToToday?: boolean;
}

export interface TriggerRecord {
  id: string;
  label: string;
  strength: number;
  rank: number;
  when: string[];
  feeling: string[];
  next: string[];
  source: 'day1' | 'slip';
}

export interface BodyCheck {
  sleep: number;
  energy: number;
  mood: number;
  worry: number;
  focus: number;
  at: string;
  source: 'day3' | 'week4' | 'week8' | 'week12';
}

export interface PlanRecord {
  id: string;
  kind: 'trigger' | 'worry' | 'chain';
  ifText: string;
  thenChips: string[];
  thenText: string;
  triggerId: string | null;
}

export interface EventRecord {
  id: string;
  type: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  risk: number | null;
  plan: { drink: string; line: string; who: string; leave: string; home: string } | null;
  outcome: 'plan' | 'hard' | 'drank' | null;
  helped: string;
  saved?: boolean;
}

export interface EveningPlanRecord {
  slots: { time: string; activity: string; isWave: boolean }[];
  windDown: string[];
  testRun?: { peak: number; after: number };
  setUp: string[];
}

export interface Plan24 {
  supportName: string;
  addSupportToSos: boolean;
  cleared: string[];
  body: string[];
  morningThing: string;
  knowsUnwellButton: boolean;
  savedAt: number;
}

export interface ExerciseData {
  readiness: { importance?: number; importanceReason?: string; confidence?: number; helpChips: string[]; helpOther?: string; ratedAt?: number };
  readinessHistory: { importance: number; confidence: number; at: number; week: number }[];
  /** 0.6c "Remind me to log each morning". Default on. */
  diaryReminderOn: boolean;
  /** "Today in real life" tasks, keyed by the day the task was given (0 to 7). */
  tasks: Partial<Record<number, TaskRecord>>;
  triggerMap: TriggerRecord[];
  urgeWait: { before: number; after: number; at: number }[];
  beliefTest?: { belief: string; predict1h?: number; predictMorning?: number; actual1h?: number | null; actualMorning?: number | null; moodTomorrow?: number; remindEvening?: boolean };
  gains?: { chips: string[]; top: string };
  worries: string[];
  bodyCheck: BodyCheck[];
  supportPerson?: { circle: string[]; name: string; message: string; helpType?: string };
  homePlaces?: { places: { id: string; label: string; cleared: boolean; clearedAt: string | null }[]; todayPlace: string; newRoute: string; shoppingList: string[] };
  plans: PlanRecord[];
  events: EventRecord[];
  evening?: EveningPlanRecord;
  plan24?: Plan24;
  urgeSurf: { before: number; after: number; mode: 'real' | 'memory'; at: number }[];
  sleepReset?: { wakeTime: string; windDown: string[]; logOn: boolean; startedAt: string };
  sleepLog: { night: number; date: string; asleepAt: string; wakeUps: number; rested: number }[];
  thoughts: { thought: string; beliefBefore: number; lastTime: string; friend: string; evidence: string; truer: string; beliefAfter: number; at: number }[];
  interests: string[];
  goodThings: { id: string; title: string; type: 'fun' | 'matters' | 'people'; at: number; enjoy: number | null; meaning: number | null; done: boolean; reviewed?: boolean }[];
  chains: { kind: 'slip' | 'close_call'; steps: string[]; exitIndex: number; newChoice: string; at: number }[];
  problems: { id: string; area: string; text: string; options: { text: string; score: number }[]; firstStep: string; due: string; review: 'done' | 'partly' | 'not_yet' | null }[];
  proudest: { text: string; week: number }[];
  doctorCard: { seenProfile?: boolean; seenDay7?: boolean; listSaved?: boolean };
  /** Lesson exercise steps the user skipped ("Skipped. Do it later."), by step id. */
  skipped: string[];
  /** When the sleep rules last showed (3 bad nights, 2 weeks of poor sleep). */
  sleepRules: { tipsAt?: number; doctorAt?: number };
}

export const initialExercises = (): ExerciseData => ({
  readiness: { helpChips: [] },
  readinessHistory: [],
  diaryReminderOn: true,
  tasks: {},
  triggerMap: [],
  urgeWait: [],
  worries: [],
  bodyCheck: [],
  plans: [],
  events: [],
  urgeSurf: [],
  sleepLog: [],
  thoughts: [],
  interests: [],
  goodThings: [],
  chains: [],
  problems: [],
  proudest: [],
  doctorCard: {},
  skipped: [],
  sleepRules: {},
});

export interface AppState extends ExerciseData {
  themeId?: import('@/theme/colors').ThemeId;
  version: 1;
  /** Age check passed and data consent given (0.0a, 0.0b). DOB itself is never stored. */
  consentAt?: number;
  audit?: { answers: AuditAnswers; score: number };
  safety?: boolean[];
  /** PHQ-2 answers (option index 0 to 3) and total, screen 0.3b. The mood score never changes the route. */
  mood?: { answers: [number, number]; score: number; at: number };
  /** D.5 has shown: the route is dependence for good (never reversed automatically). */
  diaryEscalated?: boolean;
  /** The drink diary, one entry per D.1 to D.4 run. Stored on the device only. */
  diary: DiaryRecord[];
  diaryFlags?: { d5Shown?: boolean; d6Shown?: boolean; d7LastShownAt?: number };
  /** True during a redo of Day 6 and Day 7 after a slip. */
  slipRedo?: boolean;
  crisisOpenedAt?: number[];
  route?: SafetyRoute;
  doctor: { seenAt?: number; planConfirmedAt?: number; remindLaterAt?: number };
  reasons: string[];
  numbers?: Numbers;
  contact?: { name: string; phone: string };
  program: {
    completedAt: Partial<Record<ProgramDay, number>>;
    /** Step index reached inside an unfinished day ("Keep going"). */
    stepReached: Partial<Record<ProgramDay, number>>;
    day6ReopenedAt?: number;
    /** Developer shortcut only (EXPO_PUBLIC_DEV_TOOLS). */
    devOpened?: ProgramDay[];
  };
  triggers: string[];
  worry?: string;
  hangoverAnswer?: number;
  goal?: { text: string; price?: number };
  noLine?: string;
  eveningPlan?: string;
  recordingUri?: string;
  voice: Voice;
  day7?: { noDrink: boolean };
  promise?: { signedAt: number; ownLine?: string; signature?: string };
  freeSince?: number;
  bankedFreeDays: number;
  bestStreakDays: number;
  slips: { at: number; amount: number; causes: string[]; other?: string }[];
  checkIns: CheckInRecord[];
  milestonesSeen: number[];
  firstName?: string;
  settings: {
    privateNotifications: boolean;
    reminders: { morning: boolean; trigger: boolean; night: boolean; checkIn: boolean };
  };
  coach: { messages: ChatMessage[]; ratings: number[]; booking?: { at: number; minutes: number } };
  buddy: { status: 'none' | 'searching' };
  story?: { text: string; sentAt: number };
  mentorInterestAt?: number;
  /** Rotation counter for craving scripts. */
  scriptPlays: number;
}

export const initialState = (): AppState => ({
  ...initialExercises(),
  version: 1,
  doctor: {},
  reasons: [],
  diary: [],
  program: { completedAt: {}, stepReached: {} },
  triggers: [],
  voice: 'female',
  bankedFreeDays: 0,
  bestStreakDays: 0,
  slips: [],
  checkIns: [],
  milestonesSeen: [],
  // Private notifications are On by default (approved copy, "Notes for the team").
  settings: {
    privateNotifications: true,
    reminders: { morning: true, trigger: true, night: true, checkIn: true },
  },
  coach: { messages: [], ratings: [] },
  buddy: { status: 'none' },
  scriptPlays: 0,
});
