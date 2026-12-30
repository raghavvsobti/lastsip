import type { ExpoConfig } from 'expo/config';

describe('Google Play Android configuration', () => {
  const original = process.env;
  const keys = ['EXPO_PUBLIC_PLAY_BUILD', 'EXPO_PUBLIC_DEV_TOOLS', 'EXPO_PUBLIC_SMOKE_SEED', 'EXPO_PUBLIC_PRIVACY_URL', 'EXPO_PUBLIC_SUPABASE_URL', 'EXPO_PUBLIC_SUPABASE_ANON_KEY', 'EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID', 'EAS_PROJECT_ID', 'ANDROID_PACKAGE'];

  beforeEach(() => {
    process.env = { ...original };
    keys.forEach((key) => delete process.env[key]);
  });
  afterEach(() => { process.env = original; });

  function appConfig(): ExpoConfig {
    let result!: ExpoConfig;
    jest.isolateModules(() => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const configure = require('../../app.config').default;
      result = configure({ config: {} });
    });
    return result;
  }

  function playSettings() {
    Object.assign(process.env, {
      EXPO_PUBLIC_PLAY_BUILD: 'true',
      EXPO_PUBLIC_DEV_TOOLS: 'false',
      EXPO_PUBLIC_SMOKE_SEED: '0',
      EXPO_PUBLIC_PRIVACY_URL: 'https://example.invalid/privacy',
      EXPO_PUBLIC_SUPABASE_URL: 'https://example.invalid',
      EXPO_PUBLIC_SUPABASE_ANON_KEY: 'sb_publishable_synthetic',
      EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID: 'synthetic-client',
      EAS_PROJECT_ID: 'synthetic-project',
    });
  }

  it('preserves the existing sideload profile and OTA behavior', () => {
    process.env.EAS_PROJECT_ID = 'synthetic-project';
    const config = appConfig();
    expect(config.android?.package).toBe('app.lastsip.mobile');
    expect(config.updates?.enabled).toBe(true);
    expect(config.plugins).toContain('./plugins/with-android-release');
  });

  it('uses the same package, blocks ad tracking, and lets EAS handle Play signing', () => {
    playSettings();
    const config = appConfig();
    expect(config.android?.package).toBe('app.lastsip.mobile');
    expect(config.android?.blockedPermissions).toContain('com.google.android.gms.permission.AD_ID');
    expect(config.plugins).not.toContain('./plugins/with-android-release');
    expect(config.updates?.enabled).toBe(false);
  });

  it.each(['EXPO_PUBLIC_DEV_TOOLS', 'EXPO_PUBLIC_SMOKE_SEED'])('rejects test bypass %s', (key) => {
    playSettings();
    process.env[key] = 'true';
    expect(appConfig).toThrow(/test|developer|smoke/i);
  });

  it('requires an HTTPS privacy policy and rejects partially configured auth', () => {
    playSettings();
    // Exercise the exact shared Node validation with explicit inputs. Expo's Babel
    // public-env transform may inline direct property expressions in Jest.
    const missingPrivacy = { ...process.env, EXPO_PUBLIC_PRIVACY_URL: undefined };
    const missingClient = { ...process.env, EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID: undefined };
    jest.isolateModules(() => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const { validatePlayEnvironment } = require('../../app.config');
      expect(() => validatePlayEnvironment(missingPrivacy)).toThrow(/privacy/i);
      expect(() => validatePlayEnvironment(missingClient)).toThrow(/sign-in/i);
      expect(() => validatePlayEnvironment(process.env)).not.toThrow();
      const validEnv = { ...process.env };
      expect(() => validatePlayEnvironment({ ...validEnv, EXPO_PUBLIC_SUPABASE_URL: 'http://example.invalid' })).toThrow(/HTTPS/i);
      expect(() => validatePlayEnvironment({ ...validEnv, EXPO_PUBLIC_SUPABASE_URL: 'https://name:password@example.invalid' })).toThrow(/credentials/i);
      const jwt = (role: string) => `a.${Buffer.from(JSON.stringify({ role })).toString('base64url')}.b`;
      expect(() => validatePlayEnvironment({ ...validEnv, EXPO_PUBLIC_SUPABASE_ANON_KEY: jwt('anon') })).not.toThrow();
      for (const key of [jwt('service_role'), 'sb_secret_synthetic', 'invalid', 'a.failure.b']) {
        expect(() => validatePlayEnvironment({ ...validEnv, EXPO_PUBLIC_SUPABASE_ANON_KEY: key })).toThrow(/privileged/i);
      }
    });
  });

  it('does not let a conflicting environment enable the developer panel in a Play JS bundle', () => {
    playSettings();
    process.env.EXPO_PUBLIC_DEV_TOOLS = 'true';
    process.env.EXPO_PUBLIC_SMOKE_SEED = '1';
    jest.isolateModules(() => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const { env } = require('../../src/config/env');
      expect(env.devTools).toBe(false);
      expect(env.smokeSeed).toBe(false);
    });
  });
});
