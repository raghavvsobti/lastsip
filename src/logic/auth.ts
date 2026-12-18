/** Sign-in rules. Pure functions: the order of the first screens and what a build without setup does. */

export type AuthStatus = 'loading' | 'signedOut' | 'signedIn';

/** The account backend is set up in this build when both public Supabase values exist. */
export function authConfigured(cfg: { supabaseUrl: string; supabaseAnonKey: string }): boolean {
  return cfg.supabaseUrl.length > 0 && cfg.supabaseAnonKey.length > 0;
}

/** "Continue without account" shows only in test builds (developer tools on) with no backend set up. */
export function canContinueWithoutAccount(cfg: { configured: boolean; devTools: boolean }): boolean {
  return !cfg.configured && cfg.devTools;
}

/**
 * True when the user may pass the sign-in screen: signed in, or a test build chose to go on without
 * an account, or the emulator smoke test seed is on. A store build with no setup never passes.
 */
export function isAuthed(input: { status: AuthStatus; skipped: boolean; smoke: boolean; configured: boolean; devTools: boolean }): boolean {
  if (input.smoke) return true;
  if (input.status === 'signedIn') return true;
  return input.skipped && canContinueWithoutAccount({ configured: input.configured, devTools: input.devTools });
}

export type FirstScreen = 'age' | 'auth' | 'consent' | 'app';

/** Order of the first screens: age check, sign-in, consent. Existing users who never signed in only see sign-in. */
export function firstScreen(input: { consented: boolean; authed: boolean; agePassed: boolean }): FirstScreen {
  if (input.consented) return input.authed ? 'app' : 'auth';
  if (!input.agePassed) return 'age';
  if (!input.authed) return 'auth';
  return 'consent';
}

export type SignInFailure = 'cancelled' | 'network' | 'play_services' | 'not_configured' | 'failed';

/** Maps what the Google and Supabase libraries throw to one plain reason. */
export function classifySignInError(e: unknown): SignInFailure {
  const code = String((e as { code?: unknown } | null)?.code ?? '');
  const message = String((e as { message?: unknown } | null)?.message ?? '').toLowerCase();
  if (code === '-5' || code === 'SIGN_IN_CANCELLED' || code === '12501' || code === '-3') return 'cancelled';
  if (code === 'PLAY_SERVICES_NOT_AVAILABLE') return 'play_services';
  if (message.includes('network') || message.includes('fetch') || message.includes('internet') || message.includes('offline')) return 'network';
  if (message.includes('developer_error') || message.includes('not set up')) return 'not_configured';
  return 'failed';
}
