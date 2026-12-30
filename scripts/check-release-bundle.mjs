import fs from 'node:fs';
import path from 'node:path';

// Asserts a release build (VITE_DEV_TOOLS=0) shipped no Director tooling:
// no DevHarness / studio chunks or styles, no studio entry points, and no `window.__i1419` playtest console.
const ROOT = path.resolve(process.cwd());
const outDir = path.join(ROOT, process.argv[2] ?? 'dist-release');
const assetsDir = path.join(outDir, 'assets');

if (!fs.existsSync(assetsDir)) {
  console.error(`[check-release-bundle] Missing ${path.relative(ROOT, assetsDir)} — run a release build first.`);
  process.exit(1);
}

const FORBIDDEN_CHUNKS = [/^DevHarness-/, /^DreamStudioApp-/, /^CastStudioApp-/, /^EndgameStudioApp-/, /^MinigameStudioApp-/, /^VisualStudioApp-/, /^LiveGameTuner-/, /^EffectsReviewApp-/];
// The Director Overlay's stylesheet lives in src/dev/devHarness.css and must ride in the DevHarness chunk.
const FORBIDDEN_CSS = ['#qa-harness-root', '.qa-pull-tab', '.lt-panel', '.er-root'];
const FORBIDDEN_SYMBOLS = ['mountDreamStudio', 'mountCastStudio', 'mountEndgameStudio', 'mountMinigameStudio', 'mountVisualStudio', 'mountLiveGameTuner', 'mountEffectsReview', 'class DevHarness', '__i1419', '__mgStudio'];

let errors = 0;
for (const file of fs.readdirSync(assetsDir)) {
  if (FORBIDDEN_CHUNKS.some((rx) => rx.test(file))) {
    console.error(`[check-release-bundle] Dev-only chunk present in release build: assets/${file}`);
    errors++;
  }
  if (file.endsWith('.css')) {
    const css = fs.readFileSync(path.join(assetsDir, file), 'utf8');
    for (const sel of FORBIDDEN_CSS) {
      if (css.includes(sel)) {
        console.error(`[check-release-bundle] Dev-only style "${sel}" found in assets/${file}`);
        errors++;
      }
    }
  }
  if (file.endsWith('.js')) {
    const src = fs.readFileSync(path.join(assetsDir, file), 'utf8');
    for (const sym of FORBIDDEN_SYMBOLS) {
      if (src.includes(sym)) {
        console.error(`[check-release-bundle] Dev-only symbol "${sym}" found in assets/${file}`);
        errors++;
      }
    }
  }
}

if (errors > 0) {
  console.error(`[check-release-bundle] FAILED with ${errors} issue(s). Was the build run with VITE_DEV_TOOLS=0?`);
  process.exit(1);
}
console.log('[check-release-bundle] PASS (no Director Overlay or studio code in release bundle).');
