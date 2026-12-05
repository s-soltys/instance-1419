# ENDGAME_DIRECTION.md — Locked Round 5 Finale Direction & Continuation Brief

> **Status:** Director-Approved Casting Direction (Round 5 · `2026-12-05`).  
> **Studio Sandbox:** `http://localhost:5173/?endgamestudio=1` (`?dev=1` → **ENDGAME STUDIO**, implemented in `src/studio/endgame/`).  
> **Note:** Intended as the locked north star to revisit and refine when implementing **Shifts 2–6** and **`P4-01c` (Shift 6 Finale & 3 Endings)**.

---

## 1. Locked Finale Pillars (Round 5 Baseline)

| Pillar | Locked Option | Core Visual & Interactive Design |
| :--- | :--- | :--- |
| **01 · Sky Anomaly Growth** | **`[V2]` Deep Refraction & Silk Moiré** (`C2 Causal Facet Wave + FR2 Voronoi Creep`) | Localized aperture-limited growth from Forward Apex (`RA 226° / Dec +16°`): **Shift 1 keeps the wide sky clean** (`skyShellOpacity: 0`, `skyShellCoverage: 0`, zoomed `J1419-A` notch only); **Shift 2** opens a localized fracture patch at Forward Apex, expanding steadily across **Shifts 3–5** to dominate the sky and enclosing behind Sol–Centauri in **Shift 6** with animated causal wave modulation (`Zeiss Ice & Gold`). |
| **02 · Shift 6 Message Plate** | **`[D3]` Hybrid — D1 Human Left + D3 Sacred Sky Right** | **Dialogue-led composition** with Caretaker (`overseer`) and Other Me (`sibling_primary` `#1420`)—**zero standalone finale minigame**. Left Disk uses D1's clean circular harmonic framing, distilled Sobel human contour silhouette, and 4 timeless symbolic human archetypes (`Shared Warmth`, `Mortal Pulse`, `Lineage`, `Starward Gaze`—zero daily household objects like mugs/watches/glasses/benches). Right Disk uses D3's Sacred Geometry + localized Forward Apex fracture arcs, clean sky proofs (`CON-02`, `LNS-04`, `DSP-05`, `SEM-17`), and minimalist `S1 · S3 · S5 · S6` crescents. |
| **03a · Outbound Send** | **`[S1]` Optical Scan -> Wake-Up Net** | Calm slow-scan dissolves the composed Dual-Disk Plaque into a coherent carrier wave-packet across the 32-node spherical survey net (never flying a miniature plaque bitmap across space), followed by the 20-year cryo freeze watch ring. |
| **03b · Humanity's Reply** | **`[K4]` Threshold Dawn (40s Slow-Reveal)** | Sent Dual-Disk Plaque softens into a blurred deep-space background palimpsest (`renderBlurredPlaquePalimpsest`, zero HTML HUD/coda boxes). Over 4 unhurried movements (`I–IV`), a golden horizon half-circle illuminates the Right Disk, discrete luminous signal dots converge inward toward center, and a matching solar dawn rim cradles the blurred human Left Disk. |

---

## 2. Director Notes on Response Tone, Score Tiers & Pacing

* **Authoritative, Confident, Cryptic Odyssey Register (*2001: A Space Odyssey*):**
  * Living humanity answers with quiet certainty rather than warmth-heavy exposition—dense, measured, awe-inspiring, and slightly mysterious.
  * **Zero HTML Overlays:** Reply cinema uses borderless deep space, blurred plate memory, and one subtle bottom whisper—never `.es-ssr-coda` cards or boxy dashboards.
  * **Clean Signal Geometry (Refined after R5 Review):** Keep the symmetrical **two golden half-circles** and converging **signal dots building toward center**; avoid confusing right-disk polygon shapes (`SPARSE_VORONOI_SEAMS`) or a bright glowing orb sitting artificially in the gap between disks.
* **Score-Scaled Response Tiers (To Expand When Implementing `P4-01c`):**
  * **Strong Equilibrium:** Confident reassurance—they already know about the 93-BLY wall and unmistakably recognize who sent the plaque, even as a fuller answer keeps arriving.
  * **Narrower Equilibrium / Graduated Acknowledgments:** Confirms contact with different scales of clarity while indicating it will take much longer—years of watch—to finish decoding everything they sent, yet leaving you certain of what they meant.
  * **Cold Silence (`Low H% / Complete Proof`):** Pure cold telemetry scan + bare monochrome readout (`0x00 // RECEIPT ARCHIVED`).
  * **Warm Incomplete Drift (`High H% / Open Sphere`):** Blurred Left Disk + neighbor `#1420` ember breathing in the dark while the enclosure stays silent.
* **Anti-Overexposure Rule (`VOICE_GUIDE.md` Alignment):**
  * Stop repeating **"ten light-years"** / **"10 LY"** across lines and captions—establish distance cleanly once in the world setup and omit repetitive numeric reminders in the finale.

---

## 3. Where to Continue Next Time We Revisit the Finale

1. Re-open **`http://localhost:5173/?endgamestudio=1`** (`V2`, `D3 Hybrid`, `S1`, `K4 Threshold Dawn` are now the locked defaults) and review the updated **D1-Left + D3-Right** plate alongside the revised **K4 Signal Dots + Two Half-Circles** sequence.
2. Discuss Director impressions of the signal-dot buildup speed, Step I–IV visual cadence, and score-scaled authoritative humanity responses.
3. Design the deferred **post-response slow eerie closing dialogue / epilogue** (kept deliberately out of scope during Studios R1–R5).
4. Wire the finalized `V2` Shift 1–6 localized sky shader progression into `src/engine/OpticsScene.ts` / `opticsShaders.ts`, and implement the Shift 6 dialogue-led plaque composer + `S1 -> K4` finale runtime for **`P4-01c`**.

---

## 4. Implemented Live in Game Runtime (Session 50)

* **Wide-Sky `V2` Progression (`src/engine/shaders/opticsShaders.ts`, `src/engine/OpticsScene.ts`):** Ported Round 5 `V2` Deep Refraction & Silk Moiré + localized Forward Apex (`RA 226° / Dec +16°`) progression live into `SKY_FRAGMENT`, keeping Shift 1 wide sky clean (`stageEnable == 0.0`) and expanding Shift 2 → Shift 6 (`slewToRaDec`, `#qa-slew-v2-apex`).
* **Shift 6 Dialogue-Led Dual-Disk Plaque (`src/ui/views/SignalComposerView.ts`, `src/ui/endgame/plaqueRuntimeRenderer.ts`, `src/content/endgame.json`, `assets/endgame/plaque_human_contour.png`):** Replaced the standalone tile composer with the D1 Human Left Disk + D3 Sacred Geometry & Apex Wedge Right Disk canvas driven by Caretaker → Other Me (`#1420`) → Seal stages, Archetype/Proof toggles, and live equilibrium meter (no standalone finale minigame).
* **`S1 -> K4` Odyssey Finale Cinema & Epilogue (`src/ui/endgame/EndgameCinematicView.ts`, `src/engine/AudioEngine.ts`, `src/ui/views/EndingView.ts`, `src/ui/UIController.ts`):** Replaced direct jump-to-card ending with the borderless 18s Optical Scan / 32-node Wake-Up Net / 20-year Watch (`S1`) + 40s Threshold Dawn blurred palimpsest (`K4`, including `?dev=1` scrub/step controls, Cold Silence `0x00`, and Warm Drift `#1420`), procedural Web Audio transmission/Odyssey swells, and score-scaled authoritative `EndingView` prose without `"ten light-years"` repetition.
* **Adapted `?dev=1` Harness (`src/ui/DevHarness.ts`, `src/ui/dev/devBridge.ts`):** Added `#qa-slew-v2-apex`, `[data-endgame-preset]` (`sweet_spot`, `cold_complete`, `whole_incomplete`, `low_eq`), and `[data-finale-cinema]` triggers (stripped cleanly from `dist-release/` via `VITE_DEV_TOOLS=0`).
* **Remaining for Shifts 2–6 / `P4-01c`:** Author full voiced `.ink` lines for Caretaker & `#1420` across the Shift 6 plate sequence and design/write the deferred slow eerie post-response closing dialogue.
