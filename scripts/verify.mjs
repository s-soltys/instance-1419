import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());

function run(cmd, extraEnv = {}) {
  const envPrefix = Object.entries(extraEnv)
    .map(([k, v]) => `${k}=${v} `)
    .join('');
  console.log(`\n==> ${envPrefix}${cmd}`);
  execSync(cmd, { stdio: 'inherit', cwd: ROOT, env: { ...process.env, ...extraEnv } });
}

function matchesGlob(relPath, registered) {
  if (registered.has(relPath)) return true;
  for (const pattern of registered) {
    if (pattern.includes('*')) {
      const rx = new RegExp('^' + pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]+') + '$');
      if (rx.test(relPath)) return true;
    }
  }
  return false;
}

const LFS_POINTER_PREFIX = 'version https://git-lfs.github.com/spec/v1';

function isLfsPointer(file) {
  const fd = fs.openSync(file, 'r');
  try {
    const buf = Buffer.alloc(LFS_POINTER_PREFIX.length);
    const read = fs.readSync(fd, buf, 0, buf.length, 0);
    return read === buf.length && buf.toString('utf8') === LFS_POINTER_PREFIX;
  } finally {
    fs.closeSync(fd);
  }
}

function verifyAssetManifest() {
  const manifestPath = path.join(ROOT, 'assets', 'MANIFEST.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const registered = new Set(manifest.assets.map((a) => a.path));
  const disallowed = new Set(manifest.policy?.disallowed_licenses ?? []);

  for (const entry of manifest.assets) {
    if (disallowed.has(entry.license)) {
      throw new Error(`Disallowed license "${entry.license}" on ${entry.path}`);
    }
  }

  const scanDir = (dir) => {
    if (!fs.existsSync(dir)) return;
    for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, item.name);
      if (item.isDirectory()) {
        scanDir(full);
      } else if (item.name !== 'MANIFEST.json') {
        const rel = path.relative(ROOT, full).replace(/\\/g, '/');
        if (isLfsPointer(full)) {
          throw new Error(
            `Git LFS pointer instead of real file: ${rel}. Run \`git lfs install && git lfs pull\` (CI: add the LFS pull step).`
          );
        }
        if (!matchesGlob(rel, registered)) {
          throw new Error(`Unregistered asset file missing from assets/MANIFEST.json: ${rel}`);
        }
      }
    }
  };

  scanDir(path.join(ROOT, 'assets'));
  scanDir(path.join(ROOT, 'public', 'voices'));
  scanDir(path.join(ROOT, 'public', 'music'));
  scanDir(path.join(ROOT, 'public', 'catalogs'));
  console.log('[verify] Asset (incl. astro/*.bin, catalogs), Voice & Music MANIFEST.json check PASS (no unfetched LFS pointers).');
}

const args = new Set(process.argv.slice(2));
const isFast = args.has('--fast');
const isSmoke = args.has('--smoke');
const isRelease = args.has('--release');

run('node scripts/compile-ink.mjs');
// The compiled story is committed (tests and tools import it) and rebuilt by every build. In CI,
// fail if the committed copy is stale, so it can never silently differ from the .ink sources.
if (process.env.CI) {
  try {
    execSync('git diff --exit-code --stat -- src/content/dialogue/compiled/story.ink.json', { stdio: 'inherit', cwd: ROOT });
  } catch {
    console.error(
      '\n[verify] src/content/dialogue/compiled/story.ink.json is out of date with the .ink sources. Run `npm run compile:ink` and commit the result.'
    );
    process.exit(1);
  }
}
run('./node_modules/.bin/tsc --noEmit');
run('./node_modules/.bin/tsc --noEmit -p tsconfig.tests.json');
run('./node_modules/.bin/eslint src');
run('./node_modules/.bin/vitest run');
run('node scripts/sim-playthroughs.mjs');
run(isRelease ? 'node scripts/lint-narrative.mjs --release' : 'node scripts/lint-narrative.mjs');
run('node scripts/lint-prose.mjs');
run(isRelease ? 'node scripts/audit-voices.mjs --strict' : 'node scripts/audit-voices.mjs --skip-audio-dsp');
run('node scripts/check-hygiene.mjs');
verifyAssetManifest();
if (isRelease) {
  // Release bundles strip the Director Overlay & studios; assert nothing dev-only leaked in.
  run('./node_modules/.bin/vite build --outDir dist-release', { VITE_DEV_TOOLS: '0' });
  run('node scripts/check-release-bundle.mjs dist-release');
} else {
  run('./node_modules/.bin/vite build');
}

if (isFast) {
  console.log('\n[verify] FAST GATES (1–8) PASSED (Playwright E2E deferred to smoke/CI).');
} else if (isSmoke) {
  run('node scripts/e2e-visual.mjs --smoke');
  console.log('\n[verify] SMOKE VERIFY PASSED.');
} else {
  run('node scripts/e2e-visual.mjs');
  console.log('\n[verify] ALL 9 GATES PASSED.');
}
