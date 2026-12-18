/** WhatsApp group join requests: the stored record, its checks and the Day 7 gate. Pure functions. */

export type GroupChoice = 'mixed' | 'women' | 'men';
export const GROUP_CHOICES: readonly GroupChoice[] = ['mixed', 'women', 'men'];

/**
 * One saved request. Stored on the phone. A future backend or CRM sync reads the unsynced
 * records and calls markSynced. It holds no drinking, health, mood or safety answers.
 */
export interface JoinRequest {
  id: string;
  name: string;
  /** E.164, for example +971501234567. */
  phone: string;
  /** ISO region code of the country code picked. */
  country: string;
  group: GroupChoice;
  startWeek: number;
  requestedAt: number;
  status: 'requested';
  syncedAt: number | null;
}

export const REQUEST_FIELDS = ['id', 'name', 'phone', 'country', 'group', 'startWeek', 'requestedAt', 'status', 'syncedAt'] as const;

const WEEK_MS = 7 * 86_400_000;

/** Week of the program the user is in, counted from the day they started (1 for the first week). */
export function startWeek(startedAt: number | undefined, now: number): number {
  if (!startedAt || !Number.isFinite(startedAt) || now < startedAt) return 1;
  return Math.floor((now - startedAt) / WEEK_MS) + 1;
}

export function buildRequest(input: { id: string; name: string; phone: string; country: string; group: GroupChoice; startedAt?: number; now: number }): JoinRequest {
  return {
    id: input.id,
    name: input.name.trim().replace(/\s+/g, ' ').slice(0, 60),
    phone: input.phone,
    country: input.country.toUpperCase(),
    group: input.group,
    startWeek: startWeek(input.startedAt, input.now),
    requestedAt: input.now,
    status: 'requested',
    syncedAt: null,
  };
}

/** Groups open once the course is finished (Day 7 completed even once; a slip redo does not close them). */
export function groupsOpen(program: { courseFinishedAt?: number } | undefined): boolean {
  return program?.courseFinishedAt !== undefined;
}

export const unsynced = (list: readonly JoinRequest[]): JoinRequest[] => list.filter((r) => r.syncedAt === null);

/** Safe list for old or damaged saves. Drops anything that is not a full record. */
export function cleanRequests(v: unknown): JoinRequest[] {
  if (!Array.isArray(v)) return [];
  const out: JoinRequest[] = [];
  for (const raw of v) {
    if (!raw || typeof raw !== 'object') continue;
    const r = raw as Partial<JoinRequest>;
    if (typeof r.id !== 'string' || typeof r.name !== 'string' || typeof r.phone !== 'string' || typeof r.requestedAt !== 'number' || !Number.isFinite(r.requestedAt)) continue;
    out.push({
      id: r.id,
      name: r.name,
      phone: r.phone,
      country: typeof r.country === 'string' ? r.country : '',
      group: GROUP_CHOICES.includes(r.group as GroupChoice) ? (r.group as GroupChoice) : 'mixed',
      startWeek: typeof r.startWeek === 'number' && r.startWeek >= 1 ? Math.floor(r.startWeek) : 1,
      requestedAt: r.requestedAt,
      status: 'requested',
      syncedAt: typeof r.syncedAt === 'number' && Number.isFinite(r.syncedAt) ? r.syncedAt : null,
    });
  }
  return out;
}
