/**
 * Strings that are NOT in the approved copy (content/full_scripts_v2.md).
 * Kept to a minimum: screen-reader labels, validation, and offline states the
 * copy does not cover. Every entry needs copy review before launch; see
 * docs/CONTENT.md, "Strings outside the approved copy".
 */
export const pending = {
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
  },
  validation: {
    dob: 'Please enter a real date.',
    number: 'Please enter a number.',
    time: 'Please pick a time.',
  },
  video: {
    offlineTitle: 'This video needs the internet',
    offlineBody: 'Connect to Wi-Fi or mobile data, then try again. You can read what the video says below.',
    notConfigured: 'Videos are not set up in this build yet. You can read what the video says below.',
    retry: 'Try again',
    transcript: 'What the video says',
  },
  calls: {
    noDialer: 'Calls are not available on this device. Please dial [number].',
  },
} as const;
