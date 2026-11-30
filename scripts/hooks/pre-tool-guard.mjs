import fs from 'node:fs';
import path from 'node:path';

function readStdinJson() {
  try {
    const raw = fs.readFileSync(0, 'utf8').trim();
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function isPhase6Pending(root) {
  try {
    const features = JSON.parse(fs.readFileSync(path.join(root, 'features.json'), 'utf8'));
    const p6 = (features.features || []).filter((f) => typeof f.id === 'string' && f.id.startsWith('P6-'));
    return p6.length === 0 || p6.some((f) => f.status !== 'passing');
  } catch {
    return true;
  }
}

function main() {
  const input = readStdinJson();
  const root = input.cwd || path.resolve(import.meta.dirname, '..', '..');
  const toolName = String(input?.toolCall?.name || '');
  const args = input?.toolCall?.args || {};

  if (toolName === 'write_file' || toolName === 'edit_file') {
    const targetPath = String(args.Path || args.path || args.TargetFile || '').replace(/\\/g, '/');
    const isPackageJson = targetPath === 'package.json' || targetPath.endsWith('/package.json');
    if (isPackageJson) {
      const payload = `${String(args.Content || args.content || '')}\n${String(args.Replacement || args.replacement || '')}`;
      if (/\b(?:electron|capacitor)\b/i.test(payload) && isPhase6Pending(root)) {
        process.stdout.write(
          JSON.stringify({
            decision: 'deny',
            reason:
              'Pure HTML First: adding Electron or Capacitor dependencies to package.json is blocked while Phase 6 (P6-01/P6-02) is pending.',
          })
        );
        return;
      }
    }
  }

  if (toolName === 'run_command') {
    const cmd = String(args.CommandLine || args.commandLine || args.command || '');

    if (
      /(?:generate:voices|generate-voices(?:-voxcpm2)?\.(?:mjs|py))/i.test(cmd) &&
      !/--extract-only\b/.test(cmd)
    ) {
      process.stdout.write(
        JSON.stringify({
          decision: 'ask',
          reason:
            'Creative Director requires explicit confirmation before running voice generation (npm run generate:voices).',
        })
      );
      return;
    }

    const isBareVerify =
      (/\bnpm\s+run\s+verify\b(?![:\w-])/.test(cmd) ||
        /\bnode\s+(?:\.\/)?scripts\/verify\.mjs\b/.test(cmd)) &&
      !/--fast\b|--smoke\b/.test(cmd);

    if (isBareVerify) {
      process.stdout.write(
        JSON.stringify({
          decision: 'ask',
          reason:
            'Full 9-gate `npm run verify` runs the slow 21-instrument Playwright sweep locally. Prefer `npm run verify:fast` or `npm run verify:smoke` during dev, or confirm to run full verify.',
        })
      );
      return;
    }
  }

  process.stdout.write(JSON.stringify({ decision: 'allow' }));
}

try {
  main();
} catch {
  process.stdout.write(JSON.stringify({ decision: 'allow' }));
}
