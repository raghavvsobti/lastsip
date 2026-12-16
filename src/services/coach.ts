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
    push({ from: 'me', text });
    await new Promise((r) => setTimeout(r, 600));
    push({
      from: 'coach',
      text: fill(support.coach.outOfHours, { 'coach name': env.coachName, 'local emergency number': currentRegion().emergency }),
    });
  },
  async bookCall(at, minutes) {
    setState((s) => ({ coach: { ...s.coach, booking: { at, minutes } } }));
  },
  async rate(stars) {
    setState((s) => ({ coach: { ...s.coach, ratings: [...s.coach.ratings, stars] } }));
  },
};

export const coachService: CoachService = stubCoachService;

/** The coach's welcome message (sent after Day 0), shown once at the top of the chat. */
export function welcomeMessage(): string {
  return fill(support.coach.messages.welcome, { 'first name': getState().firstName ?? 'there', 'coach name': env.coachName });
}
