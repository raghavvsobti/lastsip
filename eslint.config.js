// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'android/*', 'ios/*', 'coverage/*', 'scripts/*', 'site/*'],
  },
  {
    rules: {
      // TypeScript checks namespace members; this rule misreads `export *` re-exports.
      'import/namespace': 'off',
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: 'react-native', importNames: ['SafeAreaView'], message: 'Use react-native-safe-area-context.' },
            { name: 'expo-av', message: 'Use expo-audio / expo-video.' },
          ],
        },
      ],
    },
  },
]);
