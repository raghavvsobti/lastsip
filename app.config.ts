import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * LastSip app config.
 *
 * OTA updates (expo-updates) are configured but stay OFF until an EAS project
 * ID is provided through the EAS_PROJECT_ID environment variable. See docs/OTA.md.
 */
/** Public publishable keys and legacy JWTs with exactly the anon role are safe to embed.
 * This is classification only; authorization still depends on the provider and RLS.
 */
function isPublicSupabaseKey(key: string): boolean {
  if (/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)) return true;
  const parts = key.split('.');
  if (parts.length !== 3 || !parts.every((part) => /^[A-Za-z0-9_-]+$/.test(part))) return false;
  try {
    const payload: unknown = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    return typeof payload === 'object' && payload !== null && 'role' in payload && payload.role === 'anon';
  } catch {
    return false;
  }
}

// Expo evaluates this file in Node. Pass the environment explicitly so it is evaluated per build,
// rather than relying on Expo's public-variable inlining or cached module evaluation.
export function validatePlayEnvironment(buildEnv: NodeJS.ProcessEnv) {
  if (buildEnv.EXPO_PUBLIC_PLAY_BUILD !== 'true') return;
  if (buildEnv.EXPO_PUBLIC_DEV_TOOLS !== 'false' || (buildEnv.EXPO_PUBLIC_SMOKE_SEED && buildEnv.EXPO_PUBLIC_SMOKE_SEED !== '0')) {
    throw new Error('Play builds require developer shortcuts and smoke seeding to be disabled.');
  }
  if (!/^https:\/\/[^\s]+$/i.test(buildEnv.EXPO_PUBLIC_PRIVACY_URL?.trim() ?? '')) {
    throw new Error('Play builds require an HTTPS public privacy policy URL.');
  }
  const authSettings = [buildEnv.EXPO_PUBLIC_SUPABASE_URL, buildEnv.EXPO_PUBLIC_SUPABASE_ANON_KEY, buildEnv.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID];
  if (!authSettings.every((value) => Boolean(value?.trim()))) {
    throw new Error('Configure the complete Google sign-in/Supabase settings for this Play build.');
  }
  try {
    const url = new URL(buildEnv.EXPO_PUBLIC_SUPABASE_URL!.trim());
    if (url.protocol !== 'https:' || !url.hostname || url.username || url.password) throw new Error('unsafe URL');
  } catch {
    throw new Error('Play cloud sync requires an HTTPS Supabase URL without credentials.');
  }
  if (!isPublicSupabaseKey(buildEnv.EXPO_PUBLIC_SUPABASE_ANON_KEY!.trim())) {
    throw new Error('Play cloud sync accepts only a Supabase publishable key or legacy anon JWT, never a privileged key.');
  }
}


/**
 * Google sign-in on iPhone needs the reversed iOS client ID as a URL scheme
 * (EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID = "123-abc.apps.googleusercontent.com" gives
 * "com.googleusercontent.apps.123-abc"). A placeholder keeps builds without setup working. See docs/AUTH.md.
 */
const GOOGLE_IOS_CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID?.trim() ?? '';
const GOOGLE_IOS_URL_SCHEME = `com.googleusercontent.apps.${GOOGLE_IOS_CLIENT_ID.replace(/\.apps\.googleusercontent\.com$/, '') || 'not-configured'}`;

const BRAND = {
  teal: '#08635D',
  sand: '#F8F5EE',
  ink: '#0B1D1E',
};

export default ({ config }: ConfigContext): ExpoConfig => {
  const buildEnv = process.env;
  validatePlayEnvironment(buildEnv);
  const EAS_PROJECT_ID = buildEnv.EAS_PROJECT_ID?.trim() || undefined;
  const PLAY_BUILD = buildEnv.EXPO_PUBLIC_PLAY_BUILD === 'true';
  const UPDATES_ENABLED = !PLAY_BUILD && Boolean(EAS_PROJECT_ID);
  return ({
  ...config,
  name: 'LastSip',
  slug: 'lastsip',
  version: '1.0.0',
  // Web is used only to render screens for design review (docs/screens). Ship iOS and Android.
  platforms: ['ios', 'android', 'web'],
  web: { bundler: 'metro', output: 'single', favicon: './assets/images/favicon.png' },
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'lastsip',
  userInterfaceStyle: 'automatic',
  backgroundColor: BRAND.sand,
  runtimeVersion: { policy: 'fingerprint' },
  updates: {
    enabled: UPDATES_ENABLED,
    checkAutomatically: 'ON_LOAD',
    fallbackToCacheTimeout: 0,
    ...(EAS_PROJECT_ID ? { url: `https://u.expo.dev/${EAS_PROJECT_ID}` } : {}),
  },
  ios: {
    bundleIdentifier: process.env.IOS_BUNDLE_ID ?? 'app.lastsip.mobile',
    supportsTablet: false,
    config: { usesNonExemptEncryption: false },
  },
  android: {
    package: process.env.ANDROID_PACKAGE ?? 'app.lastsip.mobile',
    adaptiveIcon: {
      backgroundColor: '#0A3F3C',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
    // No analytics, no ad ID. Account data goes to Supabase only (docs/AUTH.md).
    blockedPermissions: ['com.google.android.gms.permission.AD_ID'],
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        backgroundColor: BRAND.sand,
        image: './assets/images/splash-icon.png',
        imageWidth: 120,
        dark: {
          backgroundColor: BRAND.ink,
          image: './assets/images/splash-icon-dark.png',
        },
      },
    ],
    'expo-sqlite',
    [
      'expo-audio',
      {
        // NOT IN APPROVED COPY: OS permission prompt, needs copy review (docs/CONTENT.md).
        microphonePermission:
          'LastSip uses the microphone so you can record your craving script in your own voice.',
      },
    ],
    'expo-video',
    [
      'expo-notifications',
      {
        icon: './assets/images/notification-icon.png',
        color: BRAND.teal,
      },
    ],
    [
      'expo-contacts',
      {
        // NOT IN APPROVED COPY: OS permission prompt, needs copy review (docs/CONTENT.md).
        contactsPermission: 'LastSip opens your contacts so you can pick an emergency contact.',
      },
    ],
    'expo-sharing',
    'expo-localization',
    'expo-secure-store',
    ['@react-native-google-signin/google-signin', { iosUrlScheme: GOOGLE_IOS_URL_SCHEME }],
    '@react-native-community/datetimepicker',
    // EAS handles upload-key signing for the dedicated Play profile. Keep local APK signing unchanged.
    ...(PLAY_BUILD ? [] : ['./plugins/with-android-release']),
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    ...(EAS_PROJECT_ID ? { eas: { projectId: EAS_PROJECT_ID } } : {}),
  },
  });
};
