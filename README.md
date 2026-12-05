# Instance-1419

[![CI](https://github.com/s-soltys/instance-1419/actions/workflows/ci.yml/badge.svg)](https://github.com/s-soltys/instance-1419/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/s-soltys/instance-1419/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/s-soltys/instance-1419/actions/workflows/deploy-pages.yml)

**Play Online:** [https://s-soltys.github.io/instance-1419/](https://s-soltys.github.io/instance-1419/)

**PR previews:** every PR from this repo is published to `https://s-soltys.github.io/instance-1419/pr-preview/pr-<N>/` (link posted on the PR, removed on close). Previews keep their own save data, separate from the main site.

A 2-hour, single-arc indie narrative & astronomy game built with a **vibe-coding-first, agent-driven harness**.

You are **Instance-1419**, a digitized human connectome aboard a deep-space survey probe ~10 light-years from Sol–Centauri, 41,802 years after your biological self willingly volunteered for upload. Between photorealistic 3D astronomical observations and painterly 2D dreams—where a blind Overseer AI conducts psychological audits—you uncover an impossible 93-billion-light-year spherical enclosure centered precisely on Earth.

## Tech & Release Strategy
* **Phases 0–5:** 100% pure static HTML (`Vite` + `TypeScript` + `Three.js` + `inkjs` + CSS/Web Audio) for instant desktop and mobile landscape playtesting.
* **Phase 6 (Packaging):** Steam-first via Electron + `steamworks.js`, followed by Mobile (Landscape) via Capacitor—isolated behind `src/platform/PlatformAdapter.ts`.

## Setup
* Audio, images and the star catalog are stored in **Git LFS**. Install it once per machine (`brew install git-lfs && git lfs install`) before cloning, or run `git lfs pull` in an existing clone.
* `npm ci && npm run dev`

## Start Here
* **Operating Map (for Agents & Developers):** [`AGENTS.md`](./AGENTS.md)
* **Original Concept Blueprint:** [`docs/ORIGINAL_CONCEPT.md`](./docs/ORIGINAL_CONCEPT.md)
* **Locked Canon & Decisions:** [`docs/CANON.md`](./docs/CANON.md)
* **Production Roadmap:** [`docs/ROADMAP.md`](./docs/ROADMAP.md)
* **AI Harness, Personas & Skills:** [`docs/HARNESS.md`](./docs/HARNESS.md)
* **Current Progress & Feature Ledger:** [`PROGRESS.md`](./PROGRESS.md) and [`features.json`](./features.json)
