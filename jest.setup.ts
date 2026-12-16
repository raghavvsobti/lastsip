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
jest.mock('expo-contacts', () => ({ presentContactPickerAsync: jest.fn(async () => null) }));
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
  const { View } = jest.requireActual('react-native');
  const identity = (v: unknown) => v;
  return {
    __esModule: true,
    default: { View },
    useSharedValue: (v: unknown) => ({ value: v }),
    useAnimatedStyle: (fn: () => object) => fn(),
    useReducedMotion: () => false,
    withTiming: identity,
    Easing: { inOut: () => identity, quad: identity },
  };
});
jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);
