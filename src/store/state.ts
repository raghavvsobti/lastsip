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

export interface AppState {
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
