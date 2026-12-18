/** The account side of sync: reads and writes the rows in Supabase (supabase/migrations). */
import type { JoinRequest } from '@/logic/community-signup';
import { STATE_SCHEMA_VERSION } from '@/logic/sync';
import type { AppState } from '@/store/state';

import { getSupabase } from './supabase';

export interface RemoteRow {
  state: Partial<AppState>;
  schemaVersion: number;
  updatedAt: number;
  deviceId: string | null;
}

export interface Remote {
  fetchState(userId: string): Promise<RemoteRow | null>;
  pushState(userId: string, row: { state: AppState; updatedAt: number; deviceId: string }): Promise<void>;
  pushRequests(userId: string, requests: readonly JoinRequest[]): Promise<void>;
  saveProfile(user: { id: string; email: string | null; name: string | null }): Promise<void>;
}

function client() {
  const c = getSupabase();
  if (!c) throw new Error('Sign in is not set up in this build.');
  return c;
}

export const supabaseRemote: Remote = {
  async fetchState(userId) {
    const { data, error } = await client().from('user_state').select('state, schema_version, updated_at, device_id').eq('user_id', userId).maybeSingle();
    if (error) throw error;
    if (!data) return null;
    return { state: data.state as Partial<AppState>, schemaVersion: Number(data.schema_version ?? 1), updatedAt: Date.parse(data.updated_at as string), deviceId: (data.device_id as string | null) ?? null };
  },
  async pushState(userId, row) {
    const { error } = await client().from('user_state').upsert({
      user_id: userId,
      state: row.state,
      schema_version: STATE_SCHEMA_VERSION,
      updated_at: new Date(row.updatedAt).toISOString(),
      device_id: row.deviceId,
    });
    if (error) throw error;
  },
  async pushRequests(userId, requests) {
    if (requests.length === 0) return;
    const { error } = await client().from('community_requests').upsert(
      requests.map((r) => ({
        client_id: r.id,
        user_id: userId,
        name: r.name,
        phone: r.phone,
        country: r.country,
        group_choice: r.group,
        start_week: r.startWeek,
        requested_at: new Date(r.requestedAt).toISOString(),
        status: r.status,
        synced_at: new Date().toISOString(),
      })),
      { onConflict: 'user_id,client_id' },
    );
    if (error) throw error;
  },
  async saveProfile(user) {
    const { error } = await client().from('profiles').upsert({ user_id: user.id, email: user.email, name: user.name }, { onConflict: 'user_id' });
    if (error) throw error;
  },
};
