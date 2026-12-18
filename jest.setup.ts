// In-memory replacement for the SQLite key-value store in tests.
jest.mock('@/store/storage', () => {
  let value: string | null = null;
  return {
    storage: {
      load: () => value,
      save: (v: string) => {
        value = v;
      },
      clear: () => {
        value = null;
      },
    },
  };
});

// Native modules that have no JS fallback in Jest.
jest.mock('expo-contacts', () => ({ Contact: { presentPicker: jest.fn(async () => null) } }));
jest.mock('react-native-view-shot', () => ({ captureRef: jest.fn(async () => 'file:///tmp/card.png') }));
jest.mock('expo-sharing', () => ({ isAvailableAsync: jest.fn(async () => false), shareAsync: jest.fn() }));
jest.mock('expo-speech', () => ({ speak: jest.fn(), stop: jest.fn(async () => undefined), getAvailableVoicesAsync: jest.fn(async () => []) }));
jest.mock('expo-network', () => ({ useNetworkState: () => ({ isConnected: true, isInternetReachable: true }) }));
jest.mock('expo-video', () => ({
  useVideoPlayer: () => ({ replace: jest.fn(), play: jest.fn(), pause: jest.fn(), muted: false, playing: false, addListener: () => ({ remove: () => undefined }) }),
  VideoView: () => null,
}));
jest.mock('expo-audio', () => ({
  useAudioPlayer: () => ({ play: jest.fn(), pause: jest.fn(), seekTo: jest.fn(), remove: jest.fn() }),
  useAudioPlayerStatus: () => ({ currentTime: 0, duration: 0, didJustFinish: false }),
  useAudioRecorder: () => ({ prepareToRecordAsync: jest.fn(), record: jest.fn(), stop: jest.fn(), uri: null }),
  useAudioRecorderState: () => ({ isRecording: false }),
  createAudioPlayer: () => ({ play: jest.fn(), pause: jest.fn(), remove: jest.fn(), playing: false }),
  requestRecordingPermissionsAsync: jest.fn(async () => ({ granted: true })),
  setAudioModeAsync: jest.fn(),
  RecordingPresets: { HIGH_QUALITY: {} },
}));
jest.mock('expo-file-system', () => ({ File: jest.fn(), Paths: { document: '/doc' } }));
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  getPermissionsAsync: jest.fn(async () => ({ granted: false, canAskAgain: false })),
  requestPermissionsAsync: jest.fn(),
  cancelAllScheduledNotificationsAsync: jest.fn(),
  dismissAllNotificationsAsync: jest.fn(),
  scheduleNotificationAsync: jest.fn(),
  setNotificationChannelAsync: jest.fn(),
  getLastNotificationResponseAsync: jest.fn(async () => null),
  addNotificationResponseReceivedListener: jest.fn(() => ({ remove: jest.fn() })),
  AndroidImportance: { DEFAULT: 3 },
  AndroidNotificationVisibility: { PRIVATE: 0 },
  SchedulableTriggerInputTypes: { DATE: 'date' },
}));
jest.mock('@react-native-community/datetimepicker', () => () => null);
// Small Reanimated stand-in covering the APIs the app uses (the package mock needs native worklets).
jest.mock('react-native-reanimated', () => {
  const RN = jest.requireActual('react-native');
  const identity = (v: unknown) => v;
  const chain: Record<string, unknown> = {};
  for (const k of ['duration', 'delay', 'easing', 'springify', 'damping', 'reduceMotion', 'withInitialValues']) chain[k] = () => chain;
  return {
    __esModule: true,
    default: { View: RN.View, Text: RN.Text, ScrollView: RN.ScrollView, createAnimatedComponent: (c: unknown) => c },
    createAnimatedComponent: (c: unknown) => c,
    useSharedValue: (v: unknown) => {
      let value = v;
      return { get: () => value, set: (n: unknown) => (value = n), value };
    },
    useAnimatedStyle: (fn: () => object) => fn(),
    useReducedMotion: () => false,
    withTiming: identity,
    withSpring: identity,
    withDelay: (_: number, v: unknown) => v,
    withRepeat: identity,
    withSequence: (...v: unknown[]) => v[v.length - 1],
    Easing: { inOut: () => identity, quad: identity, bezier: () => identity, out: () => identity },
    FadeIn: chain,
    FadeOut: chain,
    FadeInDown: chain,
    FadeInUp: chain,
    FadeInRight: chain,
    FadeOutLeft: chain,
    ZoomIn: chain,
    LinearTransition: chain,
    ReduceMotion: { System: 'system' },
  };
});
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);

// Keep layout measurable in Jest. GPU rendering needs a device check.
jest.mock('@shopify/react-native-skia', () => ({ Canvas: () => null, vec: (x: number, y: number) => ({ x, y }) }));
jest.mock('expo-clipboard', () => ({ setStringAsync: jest.fn(async () => true) }));

// In-memory replacement for the sync bookkeeping store.
jest.mock('@/store/sync-storage', () => {
  let value: string | null = null;
  return {
    syncStorage: {
      load: () => value,
      save: (v: string) => {
        value = v;
      },
      clear: () => {
        value = null;
      },
    },
  };
});

// Native sign-in and secure storage have no JS fallback in Jest.
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(async () => null),
  setItemAsync: jest.fn(async () => undefined),
  deleteItemAsync: jest.fn(async () => undefined),
}));
jest.mock('@react-native-google-signin/google-signin', () => ({
  GoogleSignin: {
    configure: jest.fn(),
    hasPlayServices: jest.fn(async () => true),
    signIn: jest.fn(async () => ({ type: 'cancelled', data: null })),
    signOut: jest.fn(async () => null),
  },
  isErrorWithCode: (e: unknown) => Boolean(e && typeof e === 'object' && 'code' in e),
  statusCodes: { SIGN_IN_CANCELLED: '-5', IN_PROGRESS: 'IN_PROGRESS', PLAY_SERVICES_NOT_AVAILABLE: 'PLAY_SERVICES_NOT_AVAILABLE' },
}));
