import { GoogleSignin } from '@react-native-google-signin/google-signin';

import { getState, replaceState, setState } from '@/store';
import { initialState } from '@/store/state';
import { loadMeta, resetMetaCache, updateMeta } from '@/store/sync-meta';

import { deleteAccount, getAuth, setAuthForTest, signInWithGoogle, signOut } from './auth';
import { deleteRecording } from './recording';
import { sync } from './sync';

const mockSignOut = jest.fn(async () => ({ error: null }));
const mockRpc = jest.fn(async () => ({ error: null as null | { message: string } }));
const mockSignInWithIdToken = jest.fn();
const mockClient = {
  auth: { signOut: mockSignOut, signInWithIdToken: mockSignInWithIdToken, getSession: jest.fn(async () => ({ data: { session: null } })), onAuthStateChange: jest.fn() },
  rpc: mockRpc,
  from: jest.fn(() => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null, error: null }) }) }), upsert: async () => ({ error: null }) })),
};
let mockConfigured = true;
jest.mock('./supabase', () => ({ getSupabase: () => (mockConfigured ? mockClient : undefined), authIsConfigured: () => mockConfigured }));
jest.mock('./recording', () => ({ deleteRecording: jest.fn(), saveRecording: jest.fn() }));
jest.mock('./notifications', () => ({ cancelAll: jest.fn(async () => undefined) }));


afterEach(() => sync.stop());

const signedIn = () => setAuthForTest({ status: 'signedIn', user: { id: 'u1', email: 'a@b.c', name: null }, skipped: false });

beforeEach(() => {
  jest.clearAllMocks();
  mockConfigured = true;
  resetMetaCache();
  updateMeta({ userId: 'u1', dirty: false, backups: [{ at: 1, reason: 'from_phone', state: '{}' }] });
  replaceState({ ...initialState(), consentAt: 5, firstName: 'Sam', diary: [{ id: 'd', loggedAt: 1, drank: false }] });
  signedIn();
});

describe('sign-out', () => {
  it('keeps nothing of the user on the phone', async () => {
    await signOut();
    expect(getState().consentAt).toBeUndefined();
    expect(getState().firstName).toBeUndefined();
    expect(getState().diary).toEqual([]);
    expect(mockSignOut).toHaveBeenCalled();
    expect(GoogleSignin.signOut).toHaveBeenCalled();
    expect(deleteRecording).toHaveBeenCalled();
    resetMetaCache();
    expect(loadMeta().userId).toBeUndefined();
    expect(loadMeta().backups).toEqual([]);
    expect(getAuth().status).toBe('signedOut');
    expect(getAuth().user).toBeNull();
  });

  it('later changes are not sent to the account', async () => {
    await signOut();
    setState({ firstName: 'Stranger' });
    expect(mockRpc).not.toHaveBeenCalled();
    expect(mockClient.from).not.toHaveBeenCalled();
  });
});

describe('delete account', () => {
  it('calls delete_my_account, then clears the phone', async () => {
    const result = await deleteAccount();
    expect(result).toEqual({ ok: true });
    expect(mockRpc).toHaveBeenCalledWith('delete_my_account');
    expect(getState().consentAt).toBeUndefined();
    expect(getAuth().status).toBe('signedOut');
    resetMetaCache();
    expect(loadMeta().userId).toBeUndefined();
  });

  it('keeps the data on the phone when the server fails, so the user tries again', async () => {
    mockRpc.mockResolvedValueOnce({ error: { message: 'network' } });
    expect(await deleteAccount()).toEqual({ ok: false });
    expect(getState().firstName).toBe('Sam');
    expect(getAuth().status).toBe('signedIn');
    expect(mockSignOut).not.toHaveBeenCalled();
  });
});

describe('sign in with Google', () => {
  beforeEach(() => setAuthForTest({ status: 'signedOut', user: null }));

  it('reports a stopped sign-in as cancelled', async () => {
    expect(await signInWithGoogle()).toEqual({ ok: false, reason: 'cancelled' });
    expect(getAuth().status).toBe('signedOut');
  });

  it('says not set up when the build has no backend', async () => {
    mockConfigured = false;
    expect(await signInWithGoogle()).toEqual({ ok: false, reason: 'not_configured' });
  });

  it('passes the Google token to Supabase and signs in', async () => {
    (GoogleSignin.signIn as jest.Mock).mockResolvedValueOnce({ type: 'success', data: { idToken: 'tok', user: {} } });
    mockSignInWithIdToken.mockResolvedValueOnce({ data: { session: { user: { id: 'u1', email: 'a@b.c', user_metadata: { full_name: 'A B' } } } }, error: null });
    const r = await signInWithGoogle();
    expect(mockSignInWithIdToken).toHaveBeenCalledWith({ provider: 'google', token: 'tok' });
    expect(r.ok).toBe(true);
    expect(getAuth().status).toBe('signedIn');
    expect(getAuth().user?.email).toBe('a@b.c');
  });

  it('shows a network failure and stays signed out', async () => {
    (GoogleSignin.signIn as jest.Mock).mockResolvedValueOnce({ type: 'success', data: { idToken: 'tok', user: {} } });
    mockSignInWithIdToken.mockRejectedValueOnce(new Error('Network request failed'));
    expect(await signInWithGoogle()).toEqual({ ok: false, reason: 'network' });
    expect(getAuth().status).toBe('signedOut');
  });
});
