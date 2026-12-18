/**
 * Account: Google sign-in through Supabase, the session, sign-out and account deletion.
 * Sign-in is required before consent. See docs/AUTH.md for the setup.
 */
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useSyncExternalStore } from 'react';
import type { Session } from '@supabase/supabase-js';

import { env } from '@/config/env';
import { authConfigured, canContinueWithoutAccount, classifySignInError, isAuthed, type AuthStatus, type SignInFailure } from '@/logic/auth';
import { resetState } from '@/store';
import { clearMeta, loadMeta } from '@/store/sync-meta';

import { cancelAll } from './notifications';
import { deleteRecording } from './recording';
import { getSupabase } from './supabase';
import { sync, type SignedInUser } from './sync';

export interface AuthSnapshot {
  status: AuthStatus;
  user: SignedInUser | null;
  /** A test build went on without an account. */
  skipped: boolean;
}

let snap: AuthSnapshot = { status: 'loading', user: null, skipped: false };
const listeners = new Set<() => void>();
let initialised = false;

function set(next: Partial<AuthSnapshot>) {
  snap = { ...snap, ...next };
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useAuth(): AuthSnapshot & { authed: boolean } {
  const s = useSyncExternalStore(subscribe, () => snap, () => snap);
  return { ...s, authed: isAuthed({ status: s.status, skipped: s.skipped, smoke: env.smokeSeed, configured: authConfigured(env), devTools: env.devTools }) };
}

export const getAuth = () => snap;

/** Tests only: set the sign-in state without Google. */
export function setAuthForTest(next: Partial<AuthSnapshot>) {
  set(next);
}

function userOf(session: Session): SignedInUser {
  const meta = session.user.user_metadata as { full_name?: string; name?: string } | undefined;
  return { id: session.user.id, email: session.user.email ?? null, name: meta?.full_name ?? meta?.name ?? null };
}

/** Called once at start. Reads the saved session from secure storage, which needs no internet. */
export async function initAuth(): Promise<void> {
  if (initialised) return;
  initialised = true;
  const skipped = sync.skippedAccount() && canContinueWithoutAccount({ configured: authConfigured(env), devTools: env.devTools });
  const supabase = getSupabase();
  if (!supabase) {
    set({ status: 'signedOut', skipped });
    return;
  }
  try {
    const { data } = await Promise.race([
      supabase.auth.getSession(),
      new Promise<{ data: { session: null } }>((resolve) => setTimeout(() => resolve({ data: { session: null } }), 5000)),
    ]);
    const session = data.session;
    if (session) {
      const user = userOf(session);
      if (loadMeta().userId === user.id) {
        // The usual case: back in the app. Work offline at once, and sync in the background.
        set({ status: 'signedIn', user, skipped: false });
        sync.start(user.id);
      } else {
        // A session this phone has no data for. The sign-in screen settles it.
        set({ status: 'signedOut', user: null, skipped });
      }
    } else {
      set({ status: 'signedOut', user: null, skipped });
    }
  } catch {
    set({ status: 'signedOut', user: null, skipped });
  }
  // The session ended elsewhere (revoked, expired): ask for sign-in again. Local data stays until sign-out.
  supabase.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_OUT' && snap.status === 'signedIn') {
      sync.stop();
      set({ status: 'signedOut', user: null });
    }
  });
}

export type SignInResult = { ok: true; action: string } | { ok: false; reason: SignInFailure };

/** Google sign-in, then Supabase, then the first sync. Never throws. */
export async function signInWithGoogle(): Promise<SignInResult> {
  const supabase = getSupabase();
  if (!supabase) return { ok: false, reason: 'not_configured' };
  try {
    GoogleSignin.configure({ webClientId: env.googleWebClientId || undefined, iosClientId: env.googleIosClientId || undefined });
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const res = await GoogleSignin.signIn();
    if (res.type !== 'success') return { ok: false, reason: 'cancelled' };
    const token = res.data.idToken;
    if (!token) return { ok: false, reason: 'failed' };
    const { data, error } = await supabase.auth.signInWithIdToken({ provider: 'google', token });
    if (error || !data.session) throw error ?? new Error('no session');
    const user = userOf(data.session);
    try {
      const { action } = await sync.onSignedIn(user);
      set({ status: 'signedIn', user, skipped: false });
      return { ok: true, action };
    } catch (e) {
      // The account copy could not be read. Do not let the user in with a guess.
      sync.stop();
      await supabase.auth.signOut({ scope: 'local' }).catch(() => undefined);
      await GoogleSignin.signOut().catch(() => undefined);
      throw e;
    }
  } catch (e) {
    return { ok: false, reason: classifySignInError(e) };
  }
}

/** Test builds only (no backend set up, developer tools on). */
export function continueWithoutAccount(): boolean {
  if (!canContinueWithoutAccount({ configured: authConfigured(env), devTools: env.devTools })) return false;
  sync.skipAccount();
  set({ skipped: true });
  return true;
}

/** Everything of the user leaves the phone: state, recording, reminders, session and sync notes. */
async function wipeDevice() {
  void cancelAll();
  sync.forget();
  clearMeta();
  const supabase = getSupabase();
  await supabase?.auth.signOut({ scope: 'local' }).catch(() => undefined);
  try {
    await GoogleSignin.signOut();
  } catch {
    // Not signed in with Google on this phone.
  }
  set({ status: 'signedOut', user: null, skipped: false });
  resetState(undefined, deleteRecording);
}

/** Sends what is waiting, then clears the phone. Returns false when some changes could not be saved. */
export async function saveBeforeSignOut(): Promise<boolean> {
  return sync.flush().catch(() => false);
}

export async function signOut(): Promise<void> {
  await wipeDevice();
}

/** Deletes the account and all its rows on the server (delete_my_account), then clears the phone. */
export async function deleteAccount(): Promise<{ ok: true } | { ok: false }> {
  const supabase = getSupabase();
  if (supabase) {
    try {
      const { error } = await supabase.rpc('delete_my_account');
      if (error) throw error;
    } catch {
      return { ok: false };
    }
  }
  await wipeDevice();
  return { ok: true };
}
