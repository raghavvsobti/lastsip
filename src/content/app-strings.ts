/**
 * Strings that are NOT in the approved copy (content/full_scripts_v3.md).
 * Kept to a minimum: screen-reader labels, validation, and offline states the
 * copy does not cover. Every entry needs copy review before launch; see
 * docs/CONTENT.md, "Strings outside the approved copy".
 */
/** Developer tools only (EXPO_PUBLIC_DEV_TOOLS builds). Never shown in store builds. */
export const dev = {
  opened: 'Developer mode: Day [N] opened',
  version: 'Version [version]',
  title: 'Developer panel',
  note: 'Testing only. Hidden when EXPO_PUBLIC_DEV_TOOLS is not "true".',
  resetProgress: 'Reset all progress (keep onboarding)',
  clearOnboarding: 'Clear onboarding (start from the age check)',
  jumpTo: 'Jump to day',
  passWait: 'Mark the 12-hour wait as passed',
  fakeFree: 'Fake days free',
  done: 'Done',
} as const;

/** Lesson list label for the drink diary step (named in exercises_integration_v2.md, not in the approved copy). */
export const diaryLabel = 'Diary';

export const pending = {
  theme: {
    label: 'Theme',
    title: 'Choose a theme',
    names: {
      harbour: 'Harbour',
      sienna: 'Sienna',
      nocturne: 'Nocturne',
      pulse: 'Pulse',
      bloom: 'Bloom',
      grove: 'Grove',
    },
  },
  a11y: {
    back: 'Back',
    close: 'Close',
    play: 'Play script',
    sosButton: 'SOS: help with a craving now',
    signature: 'Signature area. Draw your signature with one finger.',
    dayDone: 'Day [N] done',
    dayLocked: 'Day [N] locked',
    dayToday: 'Day [N], today',
    badgeLocked: 'Locked',
    rating: '[N] of 5 stars',
    moveUp: 'Move up',
    moveDown: 'Move down',
  },
  validation: {
    dob: 'Please enter a real date.',
    time: 'Please pick a time.',
  },
  video: {
    offlineTitle: 'This video needs the internet',
    offlineBody: 'Connect to Wi-Fi or mobile data, then try again. You can read what the video says below.',
    notConfigured: 'Videos are not set up in this build yet. You can read what the video says below.',
    retry: 'Try again',
    transcript: 'What the video says',
  },
  /** Lesson list step labels named in exercises_integration_v2.md (not in the approved copy). */
  stepLabels: {
    slider: 'Slider',
    chips: 'Chips',
    rank: 'Rank',
    timer: 'Timer',
    checklist: 'Checklist',
    planner: 'Planner',
    guide: 'Guide',
  },
  /** Empty-state fallbacks from the exercises_integration_v2.md placeholder table. */
  fallbacks: {
    event: 'your event',
    notLogged: 'not logged',
  },
  /** [Day 1 open time] on 0.7: "a clock time with 'today' or 'tomorrow'" (words named in the dev note, not in the copy). */
  today: 'today',
  tomorrow: 'tomorrow',
  /** M12 "We'll remind you the week before": no push text in the approved copy for it. */
  anniversaryPush: {
    full: 'One year is a week away. Your plan is ready.',
    private: 'You have a new message.',
  },
  /** Profile, "Guide training": the training parts need lead counsellor and medical advisor sign-off. */
  guideTraining: {
    notReady: 'The guide training is not ready yet. We will tell you when it is.',
  },
  calls: {
    noDialer: 'Calls are not available on this device. Please dial [number].',
  },
} as const;
