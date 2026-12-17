import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * LastSip app config.
 *
 * OTA updates (expo-updates) are configured but stay OFF until an EAS project
 * ID is provided through the EAS_PROJECT_ID environment variable. See docs/OTA.md.
 */
const EAS_PROJECT_ID = process.env.EAS_PROJECT_ID?.trim() || undefined;
const UPDATES_ENABLED = Boolean(EAS_PROJECT_ID);

const BRAND = {
  teal: '#08635D',
  sand: '#F8F5EE',
  ink: '#0B1D1E',
};

export default ({ config }: ConfigContext): ExpoConfig => ({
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
    // Local-only app: no analytics, no ad ID.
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
    '@react-native-community/datetimepicker',
    './plugins/with-android-release',
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    ...(EAS_PROJECT_ID ? { eas: { projectId: EAS_PROJECT_ID } } : {}),
  },
});
