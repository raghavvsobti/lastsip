/**
 * Coach chat service. v1 has no backend: this stub keeps messages on the device
 * and answers with the approved out-of-hours auto reply. Swap `coachService` for
 * a real implementation of `CoachService` when the coach backend exists.
 * Nothing here makes a network call.
 */
import { env } from '@/config/env';
import { currentRegion } from '@/config/countries';
import { support } from '@/content';
import { fill } from '@/logic/copy';
import { totalFreeDays } from '@/logic/streak';
import { getState, setState } from '@/store';
import type { ChatMessage } from '@/store/state';

export interface CoachService {
  send(text: string): Promise<void>;
  bookCall(at: number, minutes: number): Promise<void>;
  rate(stars: number, comment?: string): Promise<void>;
}

const id = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

function push(m: Omit<ChatMessage, 'id' | 'at'>) {
  setState((s) => ({ coach: { ...s.coach, messages: [...s.coach.messages, { ...m, id: id(), at: Date.now() }].slice(-200) } }));
}

export const stubCoachService: CoachService = {
  async send(text) {
    if (env.playBuild) return;
    push({ from: 'me', text });
    await new Promise((r) => setTimeout(r, 600));
    push({
      from: 'coach',
      text: fill(support.coach.outOfHours, { 'coach name': env.coachName, 'local emergency number': currentRegion().emergency }),
    });
  },
  async bookCall(at, minutes) {
    if (env.playBuild) return;
    setState((s) => ({ coach: { ...s.coach, booking: { at, minutes } } }));
  },
  async rate(stars) {
    if (env.playBuild) return;
    setState((s) => ({ coach: { ...s.coach, ratings: [...s.coach.ratings, stars] } }));
  },
};

export const coachService: CoachService = stubCoachService;

/**
 * The coach's set messages that are due now (welcome after Day 0, Day 3, Day 7,
 * Day 14, Day 30, Day 90, after a slip). With no backend, the stub shows them
 * at the top of the chat on the right day.
 */
export function dueCoachMessages(now: number): ChatMessage[] {
  if (env.playBuild) return [];
  const s = getState();
  const m = support.coach.messages;
  const vars = { 'first name': s.firstName ?? 'there', 'coach name': env.coachName, 'total free days': totalFreeDays(s, now) };
  const out: ChatMessage[] = [];
  const add = (key: keyof typeof m, at: number | undefined) => {
    if (at !== undefined && at <= now) out.push({ id: `coach-${key}`, from: 'coach', text: fill(m[key], vars), at });
  };
  const done = s.program.completedAt;
  add('welcome', done[0]);
  add('day3', done[3]);
  add('day7', done[7]);
  if (s.freeSince !== undefined) {
    const DAY = 86_400_000;
    add('day14', s.freeSince + 7 * DAY);
    add('day30', s.freeSince + 23 * DAY);
    add('day90', s.freeSince + 83 * DAY);
  }
  const lastSlip = s.slips[s.slips.length - 1];
  add('slip', lastSlip?.at);
  return out.sort((a, b) => a.at - b.at);
}
