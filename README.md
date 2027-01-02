# Instance-1419

[![CI](https://github.com/s-soltys/instance-1419/actions/workflows/ci.yml/badge.svg)](https://github.com/s-soltys/instance-1419/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/s-soltys/instance-1419/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/s-soltys/instance-1419/actions/workflows/deploy-pages.yml)

**Play Online:** [https://s-soltys.github.io/instance-1419/](https://s-soltys.github.io/instance-1419/)

**Dev Mode:** [https://s-soltys.github.io/instance-1419/?dev=1](https://s-soltys.github.io/instance-1419/?dev=1) (unified QA Test Harness, Scene Tuner `Shift+T`, Feedback `F8`, and Feature Flags)

**Director Studio comparisons** — Open `?dev=1&area=minigames&detail=field` and switch between **0** (approved), **A** (physical field), **B** (time exposure) and **C** (signal analysis) during play. Use `detail=exposure` or `detail=analysis` to start each instrument in that direction. Use `?dev=1&scene=sky_s6` to compare the four anomaly studies with Travelling Caustic.

**PR previews:** every PR from this repo is published to `https://s-soltys.github.io/instance-1419/pr-preview/pr-<N>/` (link posted on the PR, removed on close). Previews keep their own save data, separate from the main site.

A 2-hour, single-arc indie narrative & astronomy game built with a **vibe-coding-first, agent-driven harness**.

You are **Instance-1419**, a digitized human connectome aboard a deep-space survey probe ~10 light-years from Sol–Centauri, 41,802 years after your biological self willingly volunteered for upload. Between photorealistic 3D astronomical observations and painterly 2D dreams—where a blind Overseer AI conducts psychological audits—you uncover an impossible 93-billion-light-year spherical enclosure centered precisely on Earth.

## Tech & Release Strategy
* **Phases 0–5:** 100% pure static HTML (`Vite` + `TypeScript` + `Three.js` + `inkjs` + CSS/Web Audio) for instant desktop and mobile landscape playtesting.
* **Phase 6 (Packaging):** Steam-first via Electron + `steamworks.js`, followed by Mobile (Landscape) via Capacitor—isolated behind `src/platform/PlatformAdapter.ts`.

## Setup
* Audio, images and the star catalog are stored in **Git LFS**. Install it once per machine (`brew install git-lfs && git lfs install`) before cloning, or run `git lfs pull` in an existing clone.
* `npm ci && npm run dev`

## Dev Environment & Playtest Links

All retired standalone studios (`?studio=1`, `?review=1`, `?visualstudio=1`, `?minigamestudio=1`, `?dreamstudio=1`, `?endgamestudio=1`) are consolidated into the single unified `?dev=1` mode.

### GitHub Pages (`main`)
* **Live game:** [https://s-soltys.github.io/instance-1419/](https://s-soltys.github.io/instance-1419/)
* **Unified Dev Mode (`?dev=1`):** [https://s-soltys.github.io/instance-1419/?dev=1](https://s-soltys.github.io/instance-1419/?dev=1) — opens the **QA Test Harness** (toggle with `` ` `` or `~`), with built-in buttons for the **Scene Tuner** (`Shift+T`), **Playtest Feedback Mode** (`F8`), and the bottom-left **Feature Flags** panel (`?flags=id1,id2`).
* **Convenience links:**
  * [https://s-soltys.github.io/instance-1419/?tune=1](https://s-soltys.github.io/instance-1419/?tune=1) — alias that opens straight into the Scene Tuner inside the same unified dev mode (also supports `?dev=1&area=...&scene=...`).
  * [https://s-soltys.github.io/instance-1419/?feedback=1](https://s-soltys.github.io/instance-1419/?feedback=1) — standalone playtester feedback pill without dev tools (also available via `F8` or *Settings → Preferences*).
* **PR previews:** `https://s-soltys.github.io/instance-1419/pr-preview/pr-<N>/` — accepts the same `?dev=1`, `?tune=1`, and `?feedback=1` query parameters.

### Local dev server
* `npm ci && npm run dev` starts Vite on `http://localhost:5173/` (exposed on your LAN via `host: true` for phone/tablet testing).
* Dev tools load automatically under `npm run dev` (append `?dev=1` to auto-open the QA Test Harness drawer, or press `` ` `` / `~`, `Shift+T`, or `F8`).
* `npm run build:release` strips dev tools from `dist-release/`.

## Start Here
* **Operating Map (for Agents & Developers):** [`AGENTS.md`](./AGENTS.md)
* **Original Concept Blueprint:** [`docs/ORIGINAL_CONCEPT.md`](./docs/ORIGINAL_CONCEPT.md)
* **Locked Canon & Decisions:** [`docs/CANON.md`](./docs/CANON.md)
* **Production Roadmap:** [`docs/ROADMAP.md`](./docs/ROADMAP.md)
* **AI Harness, Personas & Skills:** [`docs/HARNESS.md`](./docs/HARNESS.md)
* **Current Progress & Feature Ledger:** [`PROGRESS.md`](./PROGRESS.md) and [`features.json`](./features.json)
