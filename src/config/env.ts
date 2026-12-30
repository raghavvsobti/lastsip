/** Public, non-secret build-time settings (see .env.example). */
import { devToolsEnabled } from '@/logic/dev-unlock';

const trim = (v: string | undefined) => (v ?? '').trim();

export const env = {
  playBuild: process.env.EXPO_PUBLIC_PLAY_BUILD === 'true',
  videoBaseUrl: trim(process.env.EXPO_PUBLIC_VIDEO_BASE_URL).replace(/\/+$/, ''),
  whatsappInviteUrl: trim(process.env.EXPO_PUBLIC_WHATSAPP_INVITE_URL),
  coachName: trim(process.env.EXPO_PUBLIC_COACH_NAME) || 'Maya',
  shareUrl: trim(process.env.EXPO_PUBLIC_SHARE_URL),
  privacyUrl: trim(process.env.EXPO_PUBLIC_PRIVACY_URL),
  termsUrl: trim(process.env.EXPO_PUBLIC_TERMS_URL),
  /** Account and sync (docs/AUTH.md). All public values. Sign-in needs the first two and a Google client ID. */
  supabaseUrl: trim(process.env.EXPO_PUBLIC_SUPABASE_URL).replace(/\/+$/, ''),
  supabaseAnonKey: trim(process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY),
  googleWebClientId: trim(process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID),
  googleIosClientId: trim(process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID),
  /** Developer shortcuts (5-tap day unlock, developer panel). Must be false in store builds. */
  devTools: process.env.EXPO_PUBLIC_PLAY_BUILD !== 'true' && devToolsEnabled(process.env.EXPO_PUBLIC_DEV_TOOLS),
  /** Emulator smoke test build (never set in builds for people). Skips sign-in. */
  smokeSeed: process.env.EXPO_PUBLIC_PLAY_BUILD !== 'true' && process.env.EXPO_PUBLIC_SMOKE_SEED === '1',
  defaultEmergencyNumber: trim(process.env.EXPO_PUBLIC_DEFAULT_EMERGENCY_NUMBER) || '998',
};
