/**
 * The whole app state. Stored locally only (expo-sqlite key-value store).
 * Nothing here ever leaves the device.
 */
import type { AuditAnswers } from '@/logic/audit';
import type { CheckInRecord } from '@/logic/checkin';
import type { JoinRequest } from '@/logic/community-signup';
import type { DoctorPlan } from '@/logic/day7';
import type { ProgramDay } from '@/logic/program';
import type { Baby, BodySign, CheckReason, Route, SafetyAnswers, SlipNow, SuicideAnswer } from '@/logic/safety';

export type Voice = 'female' | 'male' | 'mine';

export interface ChatMessage {
  id: string;
  from: 'me' | 'coach' | 'system';
  text: string;
  at: number;
}

export interface Numbers {
  drinksPerWeek: number;
  /** Worked out as weekly spend / drinks per week (0.6, version 3). */
  costPerDrink: number;
  /** 0.6 field 1: days of the week (0 = Sunday) or "It changes from week to week". Missing for saves from before v3. */
  drinkDays?: number[] | 'varies';
  /** 0.6 field 2: servings per week by stepper id (halves allowed). */
  servings?: Record<string, number>;
  /** 0.6 field 3. */
  weeklySpend?: number;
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
  /** O9: the first (`firsts[].id`) this dated event belongs to. */
  firstId?: string;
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
  doctorCard: { seenProfile?: boolean; seenDay7?: boolean; listSaved?: boolean; /** 6.3f "Add this question to my doctor list". */ medicineQuestion?: boolean };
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

/** `safety` as stored (exercises_integration_v2.md 7.8). */
export interface SafetyRecord {
  answers: SafetyAnswers;
  /** Cached result of routeOf() at the last change. Screens use the derived value. */
  route: Route;
  checkReasons: CheckReason[];
  baby: Baby;
  babyDependent: boolean;
  /** Migrated from a version 2 save on the old `dependence` route. */
  legacyDependence?: boolean;
}

export interface MoodRecord {
  /** Option index 0 to 3 for Questions 1 to 4 (3 and 4 missing on saves from before v3). */
  answers: number[];
  phq2: number;
  gad2: number;
  /** PHQ-2 total, kept for older readers. */
  score: number;
  suicideAnswer: SuicideAnswer;
  /** Days after the last drink for the Day 28 mood recheck. */
  recheckFreeDay: number;
  at: number;
}

export interface SlipRecord {
  at: number;
  /** Slip 2 option index: 0 one or two, 1 a few in one day, 2 a lot on more than one day. */
  amount: number;
  causes: string[];
  other?: string;
  /** Slip 2b. */
  rightNow?: SlipNow;
  /** Slip 2c. */
  feeling?: 'okay' | 'low' | 'crisis';
  /** Slip 2b moved the user to `withdrawal`. */
  movedToWithdrawal?: boolean;
}

/** Fields other engineers fill (docs/V3_HANDOFF.md). Every one is optional so old saves load. */
export interface V3Hooks {
  health?: { bp1?: string; ggt1?: number; date1?: string; bp2?: string; ggt2?: number; date2?: string; remindBookAt?: number };
  scale?: { day2?: 'takes' | 'even' | 'gives' | 'unsure'; day6?: 'takes' | 'even' | 'gives' | 'unsure' };
  gainsWeights?: Record<string, 1 | 2 | 3>;
  protect?: { text: string };
  identity: { day: number; rating: number | null; at: number }[];
  /** 5.2b "My lines": the answers the user saved for "when they ask why" (shown in Tools). */
  myLines: string[];
  /** When the read cards 5.2b, 6.3e and 6.3f were shown (their Tools rows show once they have). */
  seenCards?: { myLines?: number; firstWeeks?: number; medicine?: number };
  cost?: { extrasPerWeek?: number };
  slipKindWords?: string;
  /** When Slip 3b was saved. */
  slipKindWordsAt?: number;
  slipOneThought?: boolean;
  /** `slip.lastAt`: set when Slip 1 opens. Home and Progress use it for the 30-day header window and the 14-day daily check-ins. */
  slipLastAt?: number;
  /** The slip check stopped at the crisis card or the Emergency screen: Home offers to resume at Slip 3 the next day. */
  slipResumeAt?: number;
  /** Which frequency screen has shown: Day 31 and the first check-in after Day 90. */
  checkinStage?: 'd31' | 'd91';
  /** Home cards the user closed with "Got it" or "Not now", by card id (value = when). */
  homeCardsDone?: Record<string, number>;
  /** Home cards shown once: first shown time, by card id. */
  homeCardsShown?: Record<string, number>;
  /** Day 28 check and three-month check: when each was finished. */
  checkDone?: { d28?: number; d84?: number };
  /** Profile, Reminders: "Morning script" switched On by the user (the morning push otherwise ends at Day 14). */
  morningScriptAfter14?: boolean;
  /** The Day 28 check result card showed the doctor card (once only). */
  checkDoctorShown?: boolean;
  /** Monthly cards: first shown time by card id (M4 to M12). */
  monthlyShown?: Record<string, number>;
  /** M9 and M12 answers, M10 and others. */
  anniversaryPlan?: string;
  /** "Show dating tips" (Profile). Default on. */
  datingTips?: boolean;
  /** O9 round 2 and the weekly exercise queue: ids of ongoing exercises the user has finished. */
  ongoingDone?: Record<string, number>;
  /** Community: stories this reader tapped "This helped me" on, and reported ones. */
  storiesHelped?: string[];
  storiesReported?: string[];
  /** WhatsApp group join requests, kept on the phone until a backend sync reads them (src/services/community-requests.ts). */
  communityRequests?: JoinRequest[];
  /** Alcohol-free drinks card has shown once. */
  afDrinksSeen?: boolean;
  /** Guide invite: when shown, "Not now" time and how many times shown. */
  guideInvite?: { shownAt?: number; notNowAt?: number; count?: number };
  mentorInvite?: { shownAt?: number; notNowAt?: number };
  slipPlan24?: Plan24 & { slipId: string };
  goodThingsDaily: { text: string; at: number }[];
  checkinFrequency?: 'daily' | 'three' | 'weekly' | 'monthly';
  checkinDailyUntil?: number;
  firstWeekendMorning?: number;
  recheck: { phq2: number; gad2: number; auditC: number; at: number; source: string; suicide?: string }[];
  firsts: { id: string; label: string; date: string | null; ifThen: string; outcome: string }[];
  values: { value: string; action: string; notDrinkingHelps: boolean; at: number }[];
  relapsePlan?: Record<string, string>;
  identityLine?: string;
  bigDayKit?: Record<string, unknown>;
  guide?: { status: 'none' | 'training' | 'active' | 'paused' };
}

export interface AppState extends ExerciseData, V3Hooks {
  themeId?: import('@/theme/colors').ThemeId;
  version: 1;
  /** Age check passed and data consent given (0.0a, 0.0b). DOB itself is never stored. */
  consentAt?: number;
  /** AUDIT-C. Missing for `already_stopped` users whose last drink was 8 or more days ago. */
  audit?: { answers: AuditAnswers; score: number };
  /** 0.2n options 1 and 2. */
  alreadyStopped?: boolean;
  /** 0.2n "When was your last drink?" (YYYY-MM-DD). */
  stopDate?: string;
  safety?: SafetyRecord;
  /** 0.3b, four questions. Mood and worry scores never change the route. */
  mood?: MoodRecord;
  /** S3 option 2: the 6.3 card shows first on Day 6. */
  sleep?: { hardWithout?: boolean };
  /** D.5 has shown: the route is `withdrawal` for good (never reversed automatically). */
  diaryEscalated?: boolean;
  /** Slip 2b moved the user to `withdrawal` (never reversed automatically). */
  slipEscalated?: boolean;
  /** The drink diary, one entry per D.1 to D.4 run. Stored on the device only. */
  diary: DiaryRecord[];
  diaryFlags?: { d5Shown?: boolean; d5bLastShownAt?: number; d6Shown?: boolean; d6ShownAt?: number; d7LastShownAt?: number };
  /** True during a redo of Day 6 and Day 7 after a slip. */
  slipRedo?: boolean;
  crisisOpenedAt?: number[];
  /** 0.4b "Remind me later" taps (the second opens 0.4b-help). */
  doctor: { remindLaterAt?: number; remindLaterCount?: number };
  /** 0.4b-plan "What did your doctor say?". */
  doctorPlan: DoctorPlan;
  /** Day 7 date and lesson time. */
  plan: { day7Date?: string | null; day7Moved?: boolean; eventPlanFlag?: boolean; lessonTime?: string; /** Home "Keep it": the Day 7 date the "Move your Day 7?" card was dismissed for. */ keepDay7For?: string };
  /** 7.0 answers on the current Day 7 run (Question 1 "No" feeds the 7.7 low-risk lead). */
  day7Answers?: { q1?: boolean; q2?: boolean; q3?: boolean };
  /** Question 0 (Days 8 to 10 and recent stoppers): last answers by date. */
  bodyChecks: { date: string; signs: BodySign[] }[];
  reasons: string[];
  numbers?: Numbers;
  contact?: { name: string; phone: string };
  program: {
    completedAt: Partial<Record<ProgramDay, number>>;
    /** Step index reached inside an unfinished day ("Keep going"). */
    stepReached: Partial<Record<ProgramDay, number>>;
    day6ReopenedAt?: number;
    /** Set the first time Day 7 completes, never cleared (a slip redo does not undo it). */
    courseFinishedAt?: number;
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
  /**
   * 7.4. `lines` are the five promise lines as signed ('' for a line the user cleared); `slipPlan` is line 4.
   * `length` and `day30Date` come from 7.4a; `repeats30` counts "Another 30 days" (two at most).
   */
  promise?: { signedAt: number; ownLine?: string; signature?: string; slipPlan?: string; lines?: string[]; length?: 'forever' | '30'; day30Date?: string; repeats30?: number };
  /** 7.3b Pour it away: shown, and whether the user ticked "No alcohol at home". */
  pourAway?: { at: number; done: boolean; noneAtHome?: boolean };
  freeSince?: number;
  bankedFreeDays: number;
  bestStreakDays: number;
  slips: SlipRecord[];
  /** Slip 2c "Low" answers (two in 14 days show the doctor card). */
  slipLowAt: number[];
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
  /** The previous time the SOS screen opened (the week-2 style "big wave after a quiet patch" line). */
  lastSosAt?: number;
}

export const initialState = (): AppState => ({
  ...initialExercises(),
  version: 1,
  doctor: {},
  doctorPlan: {},
  plan: {},
  bodyChecks: [],
  slipLowAt: [],
  identity: [],
  myLines: [],
  goodThingsDaily: [],
  recheck: [],
  firsts: [],
  values: [],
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
