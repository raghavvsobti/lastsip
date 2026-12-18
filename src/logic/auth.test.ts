import { authConfigured, canContinueWithoutAccount, classifySignInError, firstScreen, isAuthed } from './auth';

describe('first screens: age check, sign-in, consent', () => {
  it('a new user goes age, then sign-in, then consent, then the app', () => {
    expect(firstScreen({ consented: false, authed: false, agePassed: false })).toBe('age');
    expect(firstScreen({ consented: false, authed: false, agePassed: true })).toBe('auth');
    expect(firstScreen({ consented: false, authed: true, agePassed: true })).toBe('consent');
    expect(firstScreen({ consented: true, authed: true, agePassed: false })).toBe('app');
  });
  it('signed in without an age check still starts at the age check', () => {
    expect(firstScreen({ consented: false, authed: true, agePassed: false })).toBe('age');
  });
  it('a user who agreed before accounts only sees sign-in', () => {
    expect(firstScreen({ consented: true, authed: false, agePassed: false })).toBe('auth');
  });
});

describe('builds without setup', () => {
  const none = { supabaseUrl: '', supabaseAnonKey: '' };
  it('knows when the backend is set up', () => {
    expect(authConfigured(none)).toBe(false);
    expect(authConfigured({ supabaseUrl: 'https://x.supabase.co', supabaseAnonKey: '' })).toBe(false);
    expect(authConfigured({ supabaseUrl: 'https://x.supabase.co', supabaseAnonKey: 'k' })).toBe(true);
  });
  it('test builds may continue without an account, store builds may not', () => {
    expect(canContinueWithoutAccount({ configured: false, devTools: true })).toBe(true);
    expect(canContinueWithoutAccount({ configured: false, devTools: false })).toBe(false);
    expect(canContinueWithoutAccount({ configured: true, devTools: true })).toBe(false);
  });
  it('a production build with no setup never gets past sign-in', () => {
    const base = { status: 'signedOut' as const, smoke: false, configured: false, devTools: false };
    expect(isAuthed({ ...base, skipped: false })).toBe(false);
    expect(isAuthed({ ...base, skipped: true })).toBe(false);
  });
  it('a test build gets past sign-in only after "Continue without account"', () => {
    const base = { status: 'signedOut' as const, smoke: false, configured: false, devTools: true };
    expect(isAuthed({ ...base, skipped: false })).toBe(false);
    expect(isAuthed({ ...base, skipped: true })).toBe(true);
  });
  it('the smoke seed skips sign-in', () => {
    expect(isAuthed({ status: 'signedOut', skipped: false, smoke: true, configured: false, devTools: true })).toBe(true);
  });
  it('a signed-in user is in', () => {
    expect(isAuthed({ status: 'signedIn', skipped: false, smoke: false, configured: true, devTools: false })).toBe(true);
    expect(isAuthed({ status: 'loading', skipped: false, smoke: false, configured: true, devTools: false })).toBe(false);
  });
});

describe('sign-in errors', () => {
  it('maps library errors to a plain reason', () => {
    expect(classifySignInError({ code: '-5' })).toBe('cancelled');
    expect(classifySignInError({ code: 'SIGN_IN_CANCELLED' })).toBe('cancelled');
    expect(classifySignInError({ code: 'PLAY_SERVICES_NOT_AVAILABLE' })).toBe('play_services');
    expect(classifySignInError(new Error('Network request failed'))).toBe('network');
    expect(classifySignInError(new Error('DEVELOPER_ERROR'))).toBe('not_configured');
    expect(classifySignInError(new Error('boom'))).toBe('failed');
    expect(classifySignInError(null)).toBe('failed');
  });
});
