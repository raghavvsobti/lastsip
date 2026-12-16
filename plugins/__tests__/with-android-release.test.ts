// eslint-disable-next-line @typescript-eslint/no-require-imports
const { addSigning } = require('../with-android-release');

const TEMPLATE = `android {
    signingConfigs {
        debug {
            storeFile file('debug.keystore')
        }
    }
    buildTypes {
        debug {
            signingConfig signingConfigs.debug
        }
        release {
            signingConfig signingConfigs.debug
            minifyEnabled false
        }
    }
}`;

describe('with-android-release config plugin', () => {
  it('adds a release signing config read from properties or env vars', () => {
    const out: string = addSigning(TEMPLATE);
    expect(out).toContain("findProperty('LASTSIP_UPLOAD_STORE_FILE') ?: System.getenv('LASTSIP_UPLOAD_STORE_FILE')");
    expect(out).toContain('signingConfig signingConfigs.release.storeFile ? signingConfigs.release : signingConfigs.debug');
    // Debug build type keeps the debug key.
    expect(out).toMatch(/debug \{\s+signingConfig signingConfigs\.debug/);
  });

  it('warns when falling back to the debug key', () => {
    expect(addSigning(TEMPLATE)).toContain('signed with the DEBUG key');
  });

  it('is idempotent', () => {
    const once = addSigning(TEMPLATE);
    expect(addSigning(once)).toBe(once);
  });

  it('fails loudly if the template changes shape', () => {
    expect(() => addSigning('android {}')).toThrow(/signingConfigs block not found/);
  });
});
