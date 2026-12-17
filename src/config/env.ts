/** Public, non-secret build-time settings (see .env.example). */
import { devToolsEnabled } from '@/logic/dev-unlock';

const trim = (v: string | undefined) => (v ?? '').trim();

export const env = {
  videoBaseUrl: trim(process.env.EXPO_PUBLIC_VIDEO_BASE_URL).replace(/\/+$/, ''),
  whatsappInviteUrl: trim(process.env.EXPO_PUBLIC_WHATSAPP_INVITE_URL),
  coachName: trim(process.env.EXPO_PUBLIC_COACH_NAME) || 'Maya',
  shareUrl: trim(process.env.EXPO_PUBLIC_SHARE_URL),
  privacyUrl: trim(process.env.EXPO_PUBLIC_PRIVACY_URL),
  /** Developer shortcuts (5-tap day unlock, developer panel). Must be false in store builds. */
  devTools: devToolsEnabled(process.env.EXPO_PUBLIC_DEV_TOOLS),
  defaultEmergencyNumber: trim(process.env.EXPO_PUBLIC_DEFAULT_EMERGENCY_NUMBER) || '998',
};
