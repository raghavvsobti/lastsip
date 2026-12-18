# Accounts and sync (Google sign-in, Supabase)

LastSip asks every user to sign in with Google. The whole app state is saved in their account, so a new phone gets everything back after one sign-in. The app still works offline. Changes wait on the phone and go to the account later.

Sign-in comes after the age check and before the consent screen. A build with no setup lets nobody in, except test builds (see "Builds without setup").

## What you do, step by step

### 1. Make the Supabase project

1. Go to supabase.com, make a project, pick the region closest to your users.
2. Open Project Settings, then API. Copy the **Project URL** and the **anon public key**. These two are safe to put in the app. Never copy the `service_role` key anywhere in this repo.

### 2. Make the tables

Open the SQL editor in Supabase, paste the whole file `supabase/migrations/20261218000000_accounts_and_sync.sql` and run it. Or use the CLI: `supabase link --project-ref <ref>` then `supabase db push`.

It makes three tables, all with row level security (each user reads and writes only their own rows):

| Table | What is in it |
|---|---|
| `user_state` | The whole app state of one user as JSON, with `updated_at` and the phone's `device_id`. |
| `community_requests` | WhatsApp group join requests: name, phone, country, group, start week, time, status. **This is your CRM list.** Open Table Editor, `community_requests`. |
| `profiles` | Google email and name, to see who signed up. |

It also makes the function `delete_my_account()`. The app calls it from Profile, "Delete my account and data".

You read all rows in the dashboard. The dashboard bypasses row level security. The app never does.

### 3. Make the Google Cloud clients

Go to console.cloud.google.com, make or pick a project, then APIs and Services, then OAuth consent screen (External, add your app name, support email and the privacy policy link). Then Credentials, Create credentials, OAuth client ID. Make these clients:

1. **Web client.** Type "Web application". Under Authorized redirect URIs add `https://<your-project-ref>.supabase.co/auth/v1/callback`. Copy the Client ID and the Client secret. The Client ID goes in the app (`EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`) and in Supabase. The secret goes only in Supabase.
2. **Android client.** Type "Android". Package name `app.lastsip.mobile` (or your `ANDROID_PACKAGE`). Add the **SHA-1** of the key that signs the build. Make one client for each key you use (see next section). The app never needs the Android client ID, Google checks the package and SHA-1.
3. **iOS client.** Type "iOS". Bundle ID `app.lastsip.mobile` (or your `IOS_BUNDLE_ID`). Copy the Client ID. It ends in `.apps.googleusercontent.com`. It goes in `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID`. The app builds the iOS URL scheme from it (`app.config.ts`).

### 4. Get the SHA-1 for the Android client

**The test APKs from GitHub (debug key).** When the repo has no keystore secrets, the APK is signed with the standard Expo debug key. Its SHA-1 is the same on every build:

```
5E:8F:16:06:2E:A3:CD:2C:4A:0D:54:78:76:BA:A6:F3:8C:AB:F6:25
```

You read it yourself like this. In a copy of the repo run `npx expo prebuild --platform android --no-install`, then:

```
keytool -list -v -keystore android/app/debug.keystore -alias androiddebugkey -storepass android -keypass android | grep SHA1
```

**The release key (when `ANDROID_KEYSTORE_BASE64` is set).** The CI decodes that secret into the upload keystore. To read its SHA-1 on your computer, put the same base64 text in a file and run:

```
base64 --decode keystore.b64 > upload.jks
keytool -list -v -keystore upload.jks -alias <ANDROID_KEY_ALIAS> -storepass <ANDROID_KEYSTORE_PASSWORD> | grep SHA1
```

Add that SHA-1 as a second Android client (or a second fingerprint). If you ship through Google Play App Signing, also add the **App signing key** SHA-1 from Play Console, App integrity. Delete the keystore file after you read it.

### 5. Turn on Google in Supabase

Supabase dashboard, Authentication, Sign In / Providers, Google:

1. Enable it.
2. Client ID: the Web client ID. Client secret: the Web client secret.
3. In "Authorized Client IDs" add the Web client ID. For iPhone builds add the iOS client ID too, separated by a comma.
4. Turn on **Skip nonce checks**. The Google library on the phone cannot send a nonce, so sign-in fails on iPhone without it.
5. Authentication, URL Configuration: the site URL does not matter for the app, because it signs in with a token and not with a browser redirect.

### 6. Set the GitHub repository variables

Repository, Settings, Secrets and variables, Actions, **Variables** (not Secrets):

| Variable | Value |
|---|---|
| `EXPO_PUBLIC_SUPABASE_URL` | Project URL from step 1 |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | anon public key from step 1 |
| `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` | Web client ID |
| `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID` | iOS client ID (needed for iPhone builds) |
| `EXPO_PUBLIC_PRIVACY_URL` | Your privacy policy link (shown on the sign-in screen) |
| `EXPO_PUBLIC_TERMS_URL` | Terms link (optional) |

These values go into the app bundle, so anyone can read them. That is fine. The anon key only does what the row level security rules allow. For a local build, copy `.env.example` to `.env` and fill the same names.

### 7. Rebuild

Push to `main` or run the "Android APK" workflow. Any change to the Google settings needs a new build. Install the APK, sign in, open Supabase Table Editor and check that `user_state` and `profiles` have your row.

## Builds without setup

- No `EXPO_PUBLIC_SUPABASE_URL` and no anon key: the sign-in screen says sign-in is not set up in this build.
- If `EXPO_PUBLIC_DEV_TOOLS` is `true` the screen also shows "Continue without account". The app then works as before, on this phone only, with no sync. Testers use this.
- A store build (`EXPO_PUBLIC_DEV_TOOLS` off) with no setup lets nobody past sign-in. Check the variables before you ship.
- The emulator smoke test (`EXPO_PUBLIC_SMOKE_SEED=1`) skips sign-in.

## How sync works

The code is in `src/services/sync.ts`. The rules are pure functions in `src/logic/sync.ts` with tests.

- **Right after sign-in.** The account copy is read.
  - Account has data and this phone has done nothing yet: the phone takes the account copy.
  - Account is empty: the phone's data goes up.
  - Both have progress: the copy with more progress is kept (newer if equal). The other one is saved on the phone as a backup. The developer panel lists backups and restores them. Diary entries, slips, check-ins and community requests from both sides are always merged by id, so none is lost.
- **After that.** Changes are sent about 5 seconds after the last one, and when the app goes to the background. The account copy is read when the app starts and when it comes to the front. The newest write wins for everything except those lists.
- **Offline.** Nothing waits for the network. A failed send retries after 15 seconds, then 30, up to 5 minutes, and on the next foreground.
- **What is synced.** The whole app state: progress, diary, safety and mood answers, exercises, promise, settings, community requests. Not synced: the voice recording file, the date of birth (never stored), the sync notes.
- **Community requests.** Each request is also saved as a row in `community_requests`, once (`unique (user_id, client_id)`), and marked as synced on the phone.
- **Another account on the same phone.** If a different Google account signs in on a phone that still holds someone else's data, that data is never sent to the new account. It is kept as a backup on the phone.
- **App too old.** If the account copy comes from a newer app version, sync stops and Profile asks to update the app.

## Sign-out and delete

- **Sign out** (Profile, Account). The app sends what is waiting, then warns the user. After "Sign out" this phone keeps nothing of the user: state, recording, reminders, session and sync notes are all removed.
- **Delete my account and data** (Profile). Calls `delete_my_account()`, which removes the user's rows in all three tables and the user in Supabase Auth. Then the phone is cleared. If the call fails (no internet) nothing is deleted and the user is asked to try again. App stores require this option.

## Privacy

Data now leaves the phone. It is stored in your Supabase project (choose the region on purpose). It travels over HTTPS and sits behind row level security. You, as project owner, can read it in the dashboard. Update your privacy policy so it says:

- what is stored (sign-in email and name, the app state including health and mood answers, WhatsApp join requests),
- where (Supabase, region),
- why (to give the user their data back on a new phone, and to add them to a WhatsApp group when they ask),
- how to delete it (Profile, Delete my account and data),
- that you never sell it.

The consent screen (0.0b, approved copy) says "Only you see your answers". That stays true for other users and for the app, but you can read rows in the dashboard. Have the privacy copy reviewed before launch. This file does not change approved copy.
