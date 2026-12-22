# Instance-1419

[![CI](https://github.com/s-soltys/instance-1419/actions/workflows/ci.yml/badge.svg)](https://github.com/s-soltys/instance-1419/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/s-soltys/instance-1419/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/s-soltys/instance-1419/actions/workflows/deploy-pages.yml)

**Play Online:** [https://s-soltys.github.io/instance-1419/](https://s-soltys.github.io/instance-1419/)

**PR previews:** every PR from this repo is published to `https://s-soltys.github.io/instance-1419/pr-preview/pr-<N>/` (link posted on the PR, removed on close). Previews keep their own save data, separate from the main site.

**Branch previews** build the exact branch tip independently of PRs. Push a branch named `preview/<name>` to publish on each push. For other game branches, select **Actions → Branch preview → Run workflow** and choose the branch. The workflow must exist on the selected branch. The job summary links to `pr-preview/branch-<slug>-<12 hex digits>/`. The suffix comes from the full branch name, so similarly named branches keep separate URLs and saves. Delete the branch or run with **Remove** checked to clean up. Main, pitches and PR previews stay in place.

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


## Optical experiments

Use `?flags=iris,lens-light,nebula-depth` on any playtest URL for the full sequence. Each flag is independent and off by default. LNS-04 always preserves the photograph's aspect ratio. Its Canvas path still works if the optional GPU layer is unavailable.

For a short review, append one of these queries to the built game. Each link opens the real sequence with a separate demo save namespace. Remove the `&flags=…` portion to compare the original treatment.

| Scene | Query | What to try |
| --- | --- | --- |
| Aperture | `?dev=1&optics=iris&flags=iris` | Let the shutters settle, then advance to the title. |
| Cluster J1419-A | `?dev=1&optics=lens&flags=lens-light` | Rotate the outer ring, then adjust focus in the second pass. |
| Carina | `?dev=1&optics=carina&flags=nebula-depth` | Drag the wave toward the dotted trace and watch the dust separate. |

Run `npm run build` then `node scripts/e2e-visual.mjs --flows=optics` for direct-link smoke checks. Add `--optics` to other visual test runs to enable the effects.
