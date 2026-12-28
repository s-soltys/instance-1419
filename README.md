# Instance 1419 · Afterlight

[Play the web preview](https://s-soltys.github.io/instance-1419/pr-preview/afterlight/) or [open Visual Studio](https://s-soltys.github.io/instance-1419/pr-preview/afterlight/#studio) on a desktop browser. Choose **Begin shift** for intake. **Chapters** changes the local checkpoint. The original game's saves are separate.

## Comparing the art

Use the A, B and C buttons or **[** and **]** in any of 27 stages. Each stage has its own setting. The Overseer starts in B, where a single point grows into a transmission. The other scenes default to A.

| Scene | A | B | C |
| --- | --- | --- | --- |
| Title, calls and hibernation | Afterlight | First Signal | Orrery |
| Intake and memories | Afterlight | Oil on linen | Living signal |
| Observations | Solar brass | Survey grid | Spectral drift |
| Walks | Afterlight | Drowned Cathedral | Last Meridian |

Press **P** to star a look and make it your default for this stage. Press **N** to write a note on a specific look. **V** opens the stage list, where you can jump to a preview or download picks and notes in Markdown. Studio previews leave the story checkpoint intact. Choose **Exit preview to title** to resume your saved game. Notes stay in this browser unless you export them. **H** hides or restores the toolbar.

## A visual proposal for two shifts

The original opening asks the player to find small, labeled targets against a dark sky. The sibling 3D demo gives each one presence with a mechanical eyepiece. This version starts one step earlier, with the question of what it means to wake inside a telescope.

The model is an artificial eclipse. Three disconnected bronze castings orbit a black lens, and the light changes with the speaker's voice. A large engraved 9 repeats that iris. The graphic continues into the instruments, where the edge of the image becomes the progress indicator. Try dragging the probe during a call. In sleep, an eclipse hangs over a kitchen filling with sand. The bathroom mirror looks into an ocean. On the way back to consciousness, both rooms meet on a flooded staircase. Giving up a room makes it disappear from the water. [Enter the dream](https://s-soltys.github.io/instance-1419/pr-preview/afterlight/#dream) or choose **Chapters → Crossing · Table**. The kitchen, mirror and threshold chapters jump straight to the painted dialogue.

The Overseer’s first call cuts between an exploded view of the probe, a clock, the two stars, the survey shell and the link to your neighbor. The orbits and distances are illustrative. In the dream, a path through shallow water leads to four encounters. The water reflects the scene from a second camera. The light changes as each memory surfaces.

The two contacts use different camera angles. The second probe interrupts the familiar silhouette of the first. The break in the cluster makes that difference in viewpoint useful to the story. Two mirrors have recorded something that looks identical.

The adaptation covers intake and both implemented watches in the original campaign. The later four watches are marked as planned in the source game. The opening and both calls include the optional questions and original recordings. The second watch has text dialogue, as in the original. It brings a second sighting, the log of Watch 1406 and a bedside memory. Each lost room changes warmth and persists into the next chapter. The demo uses a directed observation sequence with optional targets and a simplified memory model.

## Playing

- Use the mouse or keyboard. On the title, Up and Down select a row and Enter starts it. Drag the probe to turn it. F toggles full screen, M toggles sound, and Escape opens or closes the menu. F selects a star during the bearing puzzle.
- Walk with WASD, hold Shift to run and drag to look. The arrow keys move and turn. Approach the object at the end of each path to enter the memory, or press Space to skip the walk.
- In conversations, press Space or Enter to advance and 1–5 to reply. Up and Down select a reply and Enter chooses it. Giving up a room requires a second press to confirm. Scroll up in the right column for earlier exchanges. Hover over a spoken line and click its triangle to replay it.
- **Sol–Centauri** flashes four anchor stars. Repeat the order by selecting stars or pressing their letters. Replay the signal with R.
- **Ring Nebula** has two dispersed color channels. Slide both to their white marks, watching the nebula resolve. Up and Down switch tracks. Left and Right fine-tune.
- **Cluster J1419-A** starts in visible light. Choose Near-IR or press Space. Rotate each broken section of the line into place with a circular drag or use the two dials. Send the completed frame.
- **Carina** and **Kepler-186** ask you to match a trace. Use ↑ and ↓ to select the dial and ← and → to adjust it.
- **Horsehead** uses a polarizing filter. At the **Ultra Deep Field**, press Space three times when the ray is clear. The menu then includes the recovered log. **Fomalhaut** uses the arrow keys to position a mask.
- Reduced motion is available under Options. Without WebGL, the probe and calls use animated illustrations and all four walks use a perspective Canvas renderer. Software WebGL also uses the lighter walks. If WebGL fails mid-walk, movement continues from the same position. Restored 3D returns on the next scene.

## Build and verification

Run `npm ci` using Node 22. For a web release, `npm run pages` writes a relocatable app into `web-dist`. It loads media separately and has a path-scoped web manifest. Run `node tests/pages.mjs` to test a nested path in Chromium. To publish from this repository, commit the tested source and push to the independent `afterlight` branch, then run `npm run publish:pages`. This uses a clean sibling checkout named `instance-1419-pages`, creates it if absent and writes only `pr-preview/afterlight/` on `gh-pages`. The main site preserves this directory. The publish command requires repository push access. Check `release.json` in the preview against the source commit after Pages finishes. Set `GAME_URL` to the preview URL when running `node tests/play.mjs` to test the hosted version.

Run `npm ci` and `npm run dev` for development. `npm run build` emits the single offline file. `npm run mac` also builds and ad-hoc signs the local Swift / WebKit application and checks that its renderer reaches the first spoken line. It needs the macOS command line tools. The app is for local use and isn't notarized.

`npm test` builds and plays both branches through the offline file using Chromium. Set `CHROME_PATH` if needed. Screenshots land in [artifacts](artifacts). The paths include desktop pointer input, emulated landscape touch, a missed star, prism and plate alignment, opposite audits, chapter selection and a reload. The native check covers startup. The mobile checks are simulated.

Run `node tests/briefing.mjs` and `node tests/crossing.mjs` after building the Pages version to check the opening, scrolling dialogue history, 3D walks, replay and the loss of the mirror. Run `node tests/desktop.mjs` to check windowed and full-screen controls at 16:9, 16:10 and ultrawide sizes, chapter visibility and fine-grained mouse rotation of both plates. Run `node tests/second.mjs` for optional targets, the second shift and its endings. Run `node tests/studio.mjs` for switching all 81 looks, notes, save isolation, WebGL failure and recovery. These tests accept `GAME_URL`.

Run `node tests/startup.mjs` to profile the hosted preview with a cold browser cache, first unthrottled and then at 1.6 Mbps with 150 ms latency. It measures the animation frame following the first visible menu row, sends Enter, checks that the briefing and voice start, and lists request compression and body sizes. Set `PROFILES=0,1.6,1.6` for repeated runs or `GAME_URL` to test another preview. The reported renderer distinguishes hardware from software WebGL.

The Pages build uses Phaser's canvas core plus the Zone factory for menu hit targets. Phaser 3 manages the opening scene, animated selection and title input. Three.js renders the probe, including independently moving rings and a custom shader. Software WebGL uses a stable camera between interactions. Canvas draws the optical instruments. Dialogue, range inputs and settings use web controls. The Mac app hosts this same build in its own window.

## Sources

Media is bundled. No sibling checkout is needed to play or build. `import.mjs` is an optional legacy refresh tool for a subset of the first shift. `src/campaign.json` contains the additional dialogue, portrait cues and log from the original project's published campaign. The extra recordings and portraits match the public game.

The generated skies and six paintings, astronomical plates and project media are listed in [the manifest](assets/MANIFEST.json). See [third-party notices](NOTICE.txt). The Oil on linen look uses the original project's prototype portraits. Review media rights before a commercial release.
