---
name: visual-shader-studio
description: Author Three.js 3D astronomy optics shaders (gravitational lensing, spectral tuning, 93-billion-light-year enclosure), 2D impasto-to-shard H% degradation shaders, and cohesive swappable 2D dream character portraits/tableaus for Instance-1419.
---

# Skill: Visual & Shader Studio (`visual-shader-studio`)

## When to Use
Use when creating or iterating on GLSL shaders in `src/engine/shaders/`, 3D cosmic visuals, 2D dream tableaus, or 2D dream character portraits registered in `src/content/characters.json`.

## Required Reading Before Work
1. `docs/ART_DIRECTION.md` (§2.5 Scale Markers, 15-Plate Lazy Loading, Progressive Real-Sky & Fractal Filigree)
2. `docs/ARCHITECTURE.md` (§2.5 Schemas & `star_catalog_10ly.bin`)
3. `docs/HARNESS.md` (Taste Compass & §1.6 Split Ownership on `anomalies.json`)
4. `assets/MANIFEST.json`

## Core Workflow
1. **3D Astronomy, Scale Markers & Fractal Shell (`Three.js` + GLSL):**
   * Drive `STAR_VERTEX`/`SKY_FRAGMENT`/`ANOMALY_FRAGMENT` from `uSkySurveyTier` (`skyRevealTier` 1–6 + ~30° local sector deepening around decoded targets), `uFractalStage` (`1..6`), `uAnomalyProgress`, and `uSolDir` (20-year phase-lagged 3D spherical recursive fold filigree per `docs/ART_DIRECTION.md` §2.5).
   * Lazy-load all 15 `CosmicPlateId` plates into the bounded (`<= 6`) LRU GPU pool, angularly scaled by `scaleClass`, paired with the 6 diegetic 14px Zeiss SVG scale markers and reticle etches.
   * Keep spatial/optical/catalog fields in `anomalies.json` synced without overwriting `narrative-director` fields.
2. **2D `H%` Painterly Degradation (`dreamShaders.ts` — Candidate K):**
   * Drive Candidate K (*Magnetic Contour Filaments & Simplex Ash* — `uHumanity`, `uPruned`, `uOverseerActive`, wall-clock `uTime`) cleanly at 60fps across `H = 100%, 70%, 45%, 20%` per `docs/ART_DIRECTION.md` §3—zero rigid geometric Voronoi grids or regular tile patterns.
3. **Cohesive Swappable 2D Dream Characters & Room-Registered Conversational Posture Variants:**
   * Generate or curate dream character base paintings and branching tableaus following `docs/ART_DIRECTION.md` §3 so all **9 personas** (and any future character added to `characters.json`) share one unified oil-impasto look (`x: 0.14–0.55`, dark right third `x > 0.62`, `1280×720` WebP).
   * **Mandatory Wiped / Anonymized Facial Abstraction (Gold Reference: `assets/characters/dream_upload_witness_impasto.webp`):** Every `base`, beat, and posture painting MUST keep facial features softly wiped/obscured with bold palette-knife shadow hollows or horizontal impasto smears over eyes and mouth. Include explicit negative-prompt constraints in every generation prompt forbidding crisp eyes, pupils, irises, catchlights, white sclera, sharp eyelids/eyelashes, and photorealistic lips, and visually inspect every `.webp` via `read_file` to reject/regenerate any image that restores realistic eye detail.
   * **Mandatory Single-Setting Conversation & Cross-Encounter Distinct-Setting Pipeline (`>= 3` per character):** Derive at least **3 room-registered conversational posture variants** directly from each character's `base` painting (`ImagePaths: [base]`), locking camera framing, room architecture, light direction, props, dark right third, **and wiped impasto facial abstraction** while shifting only subtle natural body language (lean, prop interaction, small head turn) so `DreamCanvas`'s `1.15s` wet oil-glaze `uBlend` transitions stay in the **exact same setting/position within one conversation**. Across **different encounters/shifts**, author a **distinct setting/place** per persona meeting (never teleporting mid-conversation via `beat2*`/`beat3_*`/`farewell`).
   * Register `postureVariants` + every `tableaus[key]` (`label`, `image`, calibrated `faceAnchor`) in `src/content/characters.json` AND log provenance/license/`ai_generated` in `assets/MANIFEST.json`.
4. **Two-Speed Visual Verification:**
   * During active dev, run `npm run verify:fast` + targeted Playwright (`npm run test:visual:smoke` or `node scripts/e2e-visual.mjs --flows=sky,dream --mg=...`) across `1280x720` and `844x390` before handing off to `consistency-auditor` (full 21-instrument sweep runs in CI via `npm run test:visual`).

## Hard Constraints
* Never hardcode portrait file paths in engine code—always resolve through `src/content/characters.json`.
* Never introduce a new `dream_persona` without `>= 3` room-registered `postureVariants` verified on disk (enforced by `lint-narrative.mjs` Check 20 and `harness4Contracts.test.ts`), and never mix same-room `postureVariants` with cross-encounter setting keys (`beat2*`, `beat3_*`, `farewell`) inside a single conversation (`lint-narrative.mjs` Check 20b).
* Never ship any 2D dream portrait, beat tableau, or posture variant with crisp/photorealistic eyes, pupils, irises, catchlights, or white sclera—every character face MUST remain painterly and wiped per `docs/ART_DIRECTION.md` §3 (`dream_upload_witness_impasto.webp` reference).
* Keep shader complexity mobile-WebGL safe (no heavy multi-pass raymarching loops that throttle phone GPUs).
