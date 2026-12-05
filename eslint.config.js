// @ts-check
import tseslint from 'typescript-eslint';

/**
 * Architecture guardrails. These rules enforce the layering in docs/ARCHITECTURE.md; general
 * style and correctness are left to `tsc --strict` for now.
 */
const STORAGE_MESSAGE = 'Persist through platform (src/platform/PlatformAdapter.ts) so saves stay scoped per build.';
const storageGlobals = ['localStorage', 'sessionStorage', 'indexedDB'].map((name) => ({ name, message: STORAGE_MESSAGE }));
const storageProperties = ['localStorage', 'sessionStorage', 'indexedDB'].map((property) => ({
  object: 'window',
  property,
  message: STORAGE_MESSAGE,
}));

const CONTENT_JSON = {
  group: ['**/content/*.json'],
  message: "Import content through the typed content layer: `import { ... } from '../content'`.",
  allowTypeImports: true,
};
const STUDIO = {
  group: ['**/studio/*', '**/studio/**'],
  message: 'Director studios are dev-only and stripped from release builds; only src/main.ts may load them (lazily).',
};
const UI_FROM_ENGINE = {
  group: ['**/ui/*', '**/ui/**'],
  message: 'src/engine must not depend on src/ui.',
};

export default tseslint.config(
  { ignores: ['dist/**', 'dist-*/**', 'node_modules/**', 'artifacts/**', 'public/**'] },
  {
    files: ['src/**/*.ts'],
    languageOptions: { parser: tseslint.parser },
    rules: {
      'no-restricted-imports': ['error', { patterns: [CONTENT_JSON, STUDIO] }],
      'no-restricted-globals': ['error', ...storageGlobals],
      'no-restricted-properties': ['error', ...storageProperties],
    },
  },
  {
    files: ['src/engine/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [CONTENT_JSON, STUDIO, UI_FROM_ENGINE] }],
    },
  },
  {
    // The content layer itself reads the JSON.
    files: ['src/content/**/*.ts'],
    rules: { 'no-restricted-imports': 'off' },
  },
  {
    // The platform adapter owns storage; the dev-only studios keep their own scratch state.
    files: ['src/platform/**/*.ts', 'src/studio/**/*.ts'],
    rules: { 'no-restricted-globals': 'off', 'no-restricted-properties': 'off' },
  },
  {
    files: ['src/studio/**/*.ts'],
    rules: { 'no-restricted-imports': ['error', { patterns: [CONTENT_JSON] }] },
  }
);
