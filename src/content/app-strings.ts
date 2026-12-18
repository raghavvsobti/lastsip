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
  savedCopies: 'Saved copies on this phone',
  noSavedCopies: 'No saved copy.',
  restore: 'Restore',
  copyFromPhone: 'Copy of this phone, [date]',
  copyFromAccount: 'Copy from your account, [date]',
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
  /** Community: "Join a WhatsApp group" request form. Owner style: simple words, short sentences. Needs copy review. */
  community: {
    title: 'Join a WhatsApp group',
    intro: 'Give us your WhatsApp number. Our team adds you to a group later.',
    locked: 'Groups open after Day 7. Finish Day 7 first. We will be here.',
    nameLabel: 'First name or nickname',
    nameNote: 'Please add a name.',
    phoneLabel: 'WhatsApp number',
    phoneHelper: 'Use the number you have on WhatsApp.',
    phoneNote: 'Please check the number.',
    countryLabel: 'Country code',
    countryPick: 'Choose a country code',
    countryChosen: 'Country code [code], [country]',
    groupLabel: 'Choose a group',
    groups: ['Mixed', 'Women only', 'Men only'],
    consentShare: 'I agree to save my name and number so the LastSip team adds me to a WhatsApp group later.',
    consentSee: 'I understand other members of the group can see my name and phone number in WhatsApp.',
    privacy: 'We save only your name, number, country, group choice and start week. We save no drinking or health answers.',
    rulesLink: 'Read the group rules first',
    save: 'Save my request',
    saved: 'Request saved. The team will add you.',
    savedMore: 'Please keep WhatsApp on this number.',
    again: 'Add another request',
    openInvite: 'Open invite link',
    inviteFailed: 'The link did not open. Please try again.',
  },
  /**
   * Account and sync (docs/AUTH.md). Owner style: simple words, short sentences. Needs copy review.
   * The consent screen (0.0b, approved copy) still says answers stay private. Review it with the privacy policy.
   */
  auth: {
    title: 'Sign in to start',
    body: 'Your account keeps your progress safe. Change phones and sign in again. Everything comes back.',
    button: 'Continue with Google',
    working: 'Signing you in',
    restoring: 'Getting your data back',
    privacy: 'We use Google only to sign you in. Your answers are saved in your private account, so they come back on a new phone.',
    privacyLink: 'Privacy policy',
    termsLink: 'Terms of use',
    retry: 'Try again',
    errors: {
      cancelled: 'Sign in was stopped. Tap the button when you are ready.',
      network: 'No internet. Connect to Wi-Fi or mobile data and try again.',
      playServices: 'Google Play services are missing or old. Update them and try again.',
      notConfigured: 'Sign in is not set up in this build.',
      failed: 'Sign in did not work. Please try again.',
    },
    notSetUp: 'Sign in is not set up in this build.',
    notSetUpNote: 'The team is still setting this up. Please try again later.',
    continueWithout: 'Continue without account',
    profile: {
      label: 'Account',
      signedInAs: 'Signed in as [email]',
      noEmail: 'Signed in with Google',
      saved: 'Saved to your account',
      unsaved: 'Waiting for internet to save',
      updateNeeded: 'Update the app to keep saving',
      signOut: { label: 'Sign out', line: 'This phone keeps nothing of you after you sign out.', action: 'Sign out' },
      signOutConfirm: {
        title: 'Sign out?',
        body: 'Your data is saved in your account. This phone deletes its copy. Sign in again to get it back.',
        bodyUnsaved: 'We did not save your latest changes yet. If you sign out now, they are lost.',
        confirm: 'Sign out',
        cancel: 'Cancel',
      },
      delete: { label: 'Delete my account and data', line: 'Removes your account and everything saved in it. This is final.', action: 'Open' },
      deleteConfirm: {
        title: 'Delete your account?',
        body: 'We delete your account and all your data from our servers and from this phone. You do not get it back.',
        confirm: 'Delete everything',
        cancel: 'Cancel',
        done: 'Done. Your account and data are deleted.',
        failed: 'Deleting did not work. Check your internet and try again.',
      },
    },
  },
  calls: {
    noDialer: 'Calls are not available on this device. Please dial [number].',
  },
} as const;
