import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const isSingleFile = process.env.SINGLEFILE === '1';

function devAuditionsPlugin(): Plugin {
  const auditionsDir = path.resolve(process.cwd(), '.dev-auditions');
  return {
    name: 'dev-auditions-static',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/auditions', (req, res, next) => {
        const cleanUrl = (req.url ?? '/').split('?')[0].replace(/^\/+/, '');
        const resolved = path.resolve(auditionsDir, cleanUrl);
        if (
          !resolved.startsWith(auditionsDir + path.sep) ||
          !fs.existsSync(resolved) ||
          fs.statSync(resolved).isDirectory()
        ) {
          next();
          return;
        }
        const ext = path.extname(resolved).toLowerCase();
        const mime =
          ext === '.json'
            ? 'application/json; charset=utf-8'
            : ext === '.mp3'
              ? 'audio/mpeg'
              : ext === '.wav'
                ? 'audio/wav'
                : 'application/octet-stream';
        res.setHeader('Content-Type', mime);
        fs.createReadStream(resolved).pipe(res);
      });
    },
  };
}

function devFeedbackSavePlugin(): Plugin {
  const feedbackRoot = path.resolve(process.cwd(), '.feedback-sessions');
  const MAX_BODY_BYTES = 64 * 1024 * 1024;
  const SESSION_RE = /^[a-zA-Z0-9_-]{1,64}$/;
  const SHOT_RE = /^[a-zA-Z0-9._-]{1,120}\.(png|webp|jpg)$/;

  return {
    name: 'dev-feedback-save',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__dev/feedback/status', (req, res, next) => {
        if (req.method !== 'GET') {
          next();
          return;
        }
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ ok: true, workspaceDir: '.feedback-sessions' }));
      });

      server.middlewares.use('/__dev/feedback/save', (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }
        const chunks: Buffer[] = [];
        let totalBytes = 0;
        let exceeded = false;

        req.on('data', (chunk: Buffer) => {
          if (exceeded) return;
          totalBytes += chunk.length;
          if (totalBytes > MAX_BODY_BYTES) {
            exceeded = true;
            res.statusCode = 413;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ ok: false, error: 'Payload exceeds 64 MB limit' }));
            req.destroy();
            return;
          }
          chunks.push(chunk);
        });

        req.on('error', (err) => {
          if (res.writableEnded) return;
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ ok: false, error: String(err) }));
        });

        req.on('end', () => {
          if (exceeded || res.writableEnded) return;
          try {
            const raw = Buffer.concat(chunks).toString('utf8');
            const payload = JSON.parse(raw) as {
              sessionId?: unknown;
              markdown?: unknown;
              json?: unknown;
              screenshots?: Array<{ filename?: unknown; dataUrl?: unknown }>;
            };

            const sessionId = typeof payload.sessionId === 'string' ? payload.sessionId : '';
            const markdown = typeof payload.markdown === 'string' ? payload.markdown : '';
            const jsonText = typeof payload.json === 'string' ? payload.json : '';
            const screenshots = Array.isArray(payload.screenshots) ? payload.screenshots : [];

            if (!SESSION_RE.test(sessionId)) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(JSON.stringify({ ok: false, error: 'Invalid sessionId' }));
              return;
            }

            const sessionDir = path.resolve(feedbackRoot, sessionId);
            if (!sessionDir.startsWith(feedbackRoot + path.sep)) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json; charset=utf-8');
              res.end(JSON.stringify({ ok: false, error: 'Invalid session path' }));
              return;
            }

            const shotsDir = path.join(sessionDir, 'screenshots');
            fs.mkdirSync(shotsDir, { recursive: true });
            fs.writeFileSync(path.join(sessionDir, 'FEEDBACK.md'), markdown, 'utf8');
            fs.writeFileSync(path.join(sessionDir, 'feedback.json'), jsonText, 'utf8');

            let fileCount = 2;
            for (const shot of screenshots) {
              const filename = typeof shot?.filename === 'string' ? shot.filename : '';
              const dataUrl = typeof shot?.dataUrl === 'string' ? shot.dataUrl : '';
              if (!SHOT_RE.test(filename) || filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.end(JSON.stringify({ ok: false, error: `Invalid screenshot filename: ${filename}` }));
                return;
              }
              const match = /^data:image\/(?:png|webp|jpeg);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
              if (!match) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.end(JSON.stringify({ ok: false, error: `Invalid screenshot dataUrl for ${filename}` }));
                return;
              }
              const targetPath = path.resolve(shotsDir, filename);
              if (!targetPath.startsWith(shotsDir + path.sep)) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.end(JSON.stringify({ ok: false, error: 'Invalid screenshot target path' }));
                return;
              }
              fs.writeFileSync(targetPath, Buffer.from(match[1], 'base64'));
              fileCount++;
            }

            const relativeDir = `.feedback-sessions/${sessionId}`;
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(
              JSON.stringify({
                ok: true,
                relativeDir,
                markdownPath: `${relativeDir}/FEEDBACK.md`,
                fileCount,
              })
            );
          } catch (err) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ ok: false, error: err instanceof Error ? err.message : String(err) }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [devAuditionsPlugin(), devFeedbackSavePlugin(), ...(isSingleFile ? [viteSingleFile()] : [])],
  build: {
    target: 'es2022',
    outDir: isSingleFile ? 'dist-single' : 'dist',
    assetsInlineLimit: isSingleFile ? 100000000 : 4096,
    rollupOptions: isSingleFile
      ? undefined
      : {
          output: {
            manualChunks: {
              three: ['three'],
              inkjs: ['inkjs'],
            },
          },
        },
  },
  server: {
    // Exposed on the LAN for phone/tablet playtesting. Note the dev-only /__dev/feedback/save
    // endpoint is reachable by anyone on the same network while `npm run dev` runs.
    host: true,
    port: 5173,
  },
});
