// @ts-check
import fs from 'node:fs';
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
const DEV = {
  group: ['**/dev/*', '**/dev/**'],
  message: 'src/dev is the dev-only Director Overlay; only AppShell loads it (lazily), so release builds drop it.',
};
const SHELL = {
  group: ['**/shell/*', '**/AppShell', '../../AppShell'],
  message: 'Scenes get what they need through their host interface; they must not reach into the shell.',
};
/** The UI kit (kit, views, hud, input) sits below scenes and the shell. */
const UI_UPWARD = {
  group: ['**/shell/*', '**/scenes/*', '**/scenes/**', '**/controllers/*', '**/ui/flow/*', '../flow/*'],
  message: 'src/ui/kit, views, hud and input are leaves: pass what they need in instead of importing scenes, controllers or the shell.',
};
const UI_FROM_ENGINE = {
  group: ['**/ui/*', '**/ui/**'],
  message: 'src/engine must not depend on src/ui.',
};

/** Each scene may use `scenes/shared` but not another scene's values (types are fine). */
const SCENES_DIR = 'src/ui/scenes';
const sceneNames = fs.existsSync(SCENES_DIR)
  ? fs.readdirSync(SCENES_DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
  : [];
const sceneBoundaries = sceneNames.map((scene) => {
  const others = sceneNames.filter((n) => n !== scene && n !== 'shared');
  return {
    files: [`${SCENES_DIR}/${scene}/**/*.ts`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            CONTENT_JSON,
            STUDIO,
            DEV,
            SHELL,
            ...(others.length > 0
              ? [
                  {
                    group: others.flatMap((n) => [`../${n}/*`, `**/scenes/${n}/*`]),
                    message: 'Scenes stay independent: move shared pieces to scenes/shared or pass them through the host.',
                    allowTypeImports: true,
                  },
                ]
              : []),
          ],
        },
      ],
    },
  };
});

/** max-lines ratchet (D9): 500 for every file; files already over it may not grow. */
const MAX_LINES = 500;
const maxLinesBaseline = JSON.parse(fs.readFileSync('scripts/max-lines-baseline.json', 'utf8')).files;
const maxLinesRule = (max) => ['error', { max, skipBlankLines: false, skipComments: false }];
const maxLinesOverrides = Object.entries(maxLinesBaseline).map(([file, max]) => ({
  files: [file],
  rules: { 'max-lines': maxLinesRule(max) },
}));

export default tseslint.config(
  { ignores: ['dist/**', 'dist-*/**', 'node_modules/**', 'artifacts/**', 'public/**'] },
  {
    files: ['src/**/*.ts'],
    languageOptions: { parser: tseslint.parser },
    rules: {
      'no-restricted-imports': ['error', { patterns: [CONTENT_JSON, STUDIO, DEV] }],
      'no-restricted-globals': ['error', ...storageGlobals],
      'no-restricted-properties': ['error', ...storageProperties],
    },
  },
  {
    files: ['src/engine/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [CONTENT_JSON, STUDIO, UI_FROM_ENGINE, DEV] }],
    },
  },
  {
    // Instruments reach the device only through core/minigameServices (installed by the shell).
    files: ['src/engine/minigames/**/*.ts'],
    ignores: ['src/engine/minigames/core/minigameServices.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            CONTENT_JSON,
            STUDIO,
            UI_FROM_ENGINE,
            DEV,
            { group: ['**/platform/*'], message: 'Use haptic() from core/minigameServices instead of the platform singleton.', allowTypeImports: true },
          ],
        },
      ],
    },
  },
  {
    // Story flow and rules are pure: no DOM, no clock (the UI's cue runner owns timing).
    files: ['src/engine/flow/**/*.ts', 'src/engine/rules/**/*.ts', 'src/engine/warmthBand.ts'],
    rules: {
      'no-restricted-globals': [
        'error',
        ...storageGlobals,
        ...['window', 'document', 'navigator', 'performance', 'requestAnimationFrame', 'setTimeout', 'setInterval', 'HTMLElement'].map((name) => ({
          name,
          message: 'engine/flow and engine/rules stay DOM-free and clock-free so the simulator can run them in Node.',
        })),
      ],
    },
  },
  {
    // The content layer itself reads the JSON, and owns its schema types: it never imports code layers.
    files: ['src/content/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/engine/*', '**/engine/**', '**/ui/*', '**/ui/**', '**/platform/*', '**/dev/*', '**/studio/*'],
              message: 'src/content is the bottom layer: put shared shapes in src/content/schema and import them from the engine.',
            },
          ],
        },
      ],
    },
  },
  {
    // The platform adapter owns storage; the dev-only studios keep their own scratch state.
    files: ['src/platform/**/*.ts', 'src/studio/**/*.ts'],
    rules: { 'no-restricted-globals': 'off', 'no-restricted-properties': 'off' },
  },
  {
    files: ['src/studio/**/*.ts'],
    rules: { 'no-restricted-imports': ['error', { patterns: [CONTENT_JSON] }] },
  },
  {
    // The dev tools and the shell that loads them.
    files: ['src/dev/**/*.ts', 'src/ui/shell/AppShell.ts'],
    rules: { 'no-restricted-imports': ['error', { patterns: [CONTENT_JSON, STUDIO] }] },
  },
  {
    files: ['src/ui/kit/**/*.ts', 'src/ui/views/**/*.ts', 'src/ui/hud/**/*.ts', 'src/ui/input/**/*.ts'],
    rules: { 'no-restricted-imports': ['error', { patterns: [CONTENT_JSON, STUDIO, DEV, UI_UPWARD] }] },
  },
  ...sceneBoundaries,
  {
    files: ['src/**/*.ts'],
    ignores: ['src/studio/**'],
    rules: { 'max-lines': maxLinesRule(MAX_LINES) },
  },
  ...maxLinesOverrides
);
