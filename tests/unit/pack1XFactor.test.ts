import { beforeEach, describe, expect, it } from 'vitest';
import uiCopy from '../../src/content/ui_copy.json';
import { StateStore } from '../../src/engine/StateStore';
import { DreamDirector, resolveWarmthBand } from '../../src/ui/directors/DreamDirector';
import { renderObjectGlyph } from '../../src/ui/SpeakerAvatar';
import { formatInlineHighlights, stripInlineHighlights } from '../../src/ui/views/DialogueFeedView';

describe('Pack 1 X-Factor features', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('#5 Living Redaction Shimmer wraps [RELATION:*] cleanly while preserving TTS stripInlineHighlights parity', () => {
    const line = 'Still waiting for [RELATION:SPOUSE_01] across [[warm:warm light]].';
    const html = formatInlineHighlights(line);
    expect(html).toContain('class="redaction-tag"');
    expect(html).toContain('data-relation="SPOUSE_01"');
    expect(html).toContain('<span class="redaction-code">[RELATION:SPOUSE_01]</span>');
    expect(html).toContain('class="redaction-ghost"');
    // Stripped TTS string must remain untouched and never inject ghost syllables
    expect(stripInlineHighlights(line)).toBe('Still waiting for [RELATION:SPOUSE_01] across warm light.');
  });

  it('#6 Silent UI Drift resolves warm / steady / cold bands and distinct clinical cold vocabulary', () => {
    expect(resolveWarmthBand(72)).toBe('warm');
    expect(resolveWarmthBand(52)).toBe('steady');
    expect(resolveWarmthBand(32)).toBe('cold');
    expect(uiCopy.warmthDrift.warm.warmthLabel).toBe('WARMTH');
    expect(uiCopy.warmthDrift.warm.sleepCta).toBe('SLEEP · ENTER DREAM');
    expect(uiCopy.warmthDrift.cold.warmthLabel).toBe('COHERENCE');
    expect(uiCopy.warmthDrift.cold.sleepCta).toBe('RUN DEFRAGMENTATION');
    expect(uiCopy.warmthDrift.cold.commsCta).toBe('SYNC PROBE 1420');
  });

  it('#10 Prune Shear renders fractured SVG object glyphs, Max_H scar zone, and disabled pruned room chips', () => {
    const intactSvg = renderObjectGlyph('chipped_mug', '#ebb062', 20, false);
    const fracturedSvg = renderObjectGlyph('chipped_mug', '#96b3c4', 20, true);
    expect(intactSvg).not.toContain('is-fractured-glyph');
    expect(fracturedSvg).toContain('is-fractured-glyph');
    expect(fracturedSvg).toContain('#ff8b80');

    const store = new StateStore();
    store.patch({
      shift: 2,
      humanity: 38,
      maxHumanity: 56,
      activeDreamPersonaId: 'phantom_spouse',
      prunedPersonas: ['phantom_spouse'],
    });

    const host = document.createElement('div');
    host.innerHTML = `
      <aside id="dream-ribbon">
        <div id="dream-speaker-bay"></div>
        <div id="humanity-register">
          <div class="register-head"><span id="register-band-label"></span></div>
          <div class="register-bar"><div class="register-fill" id="register-fill"></div></div>
        </div>
      </aside>
    `;

    const director = new DreamDirector();
    director.syncDreamRegister(
      {
        humanityReg: host.querySelector('#humanity-register'),
        regBandLabel: host.querySelector('#register-band-label'),
        regFill: host.querySelector('#register-fill'),
        dreamSpeakerBay: host.querySelector('#dream-speaker-bay'),
        dreamRibbon: host.querySelector('#dream-ribbon'),
      },
      store.getState(),
      store,
      () => {}
    );

    const scar = host.querySelector<HTMLElement>('.register-scar');
    expect(scar).not.toBeNull();
    expect(scar?.classList.contains('hidden')).toBe(false);
    expect(scar?.style.left).toBe('56%');
    expect(scar?.style.width).toBe('44%');
    expect(host.querySelector('.dream-header-glyph svg')?.classList.contains('is-fractured-glyph')).toBe(true);
    const prunedChip = host.querySelector<HTMLButtonElement>('.dream-room-chip.is-pruned');
    expect(prunedChip).not.toBeNull();
    expect(prunedChip?.disabled).toBe(true);
    expect(prunedChip?.textContent).toContain('CUT');
    store.dispose();
  });

  it('#13 Overseer Blind-Spot Peek & #21 Audit Verdict Stamps render live CH-1 drift, CH-2 NULL air-gap, and psych file verdicts', () => {
    const store = new StateStore();
    store.patch({
      shift: 2,
      chaosDrift: 54,
      overseerSuspicion: 2,
      lastAuditOutcome: 'none',
    });

    const vWarn = store.recordAuditVerdict();
    expect(vWarn.code).toBe('PAREIDOLIA_WATCH');
    expect(vWarn.tone).toBe('warn');

    store.patch({ shift: 3, lastAuditOutcome: 'pruned' });
    const vPruned = store.recordAuditVerdict();
    expect(vPruned.code).toBe('COHERENCE_TRIMMED');
    expect(vPruned.tone).toBe('cold');
    expect(store.getState().auditVerdicts).toHaveLength(2);

    const bay = document.createElement('div');
    const director = new DreamDirector();
    director.renderOverseerAvatarBay(bay, store.getState());
    expect(bay.textContent).toContain('CH-1 · PSYCHE DRIFT');
    expect(bay.textContent).toContain('CH-2 · EXTERNAL OPTICS');
    expect(bay.textContent).toContain('AIR-GAP · 0x0000 NULL');
    expect(bay.textContent).toContain('S2 · PAREIDOLIA_WATCH');
    expect(bay.textContent).toContain('S3 · COHERENCE_TRIMMED');
    store.dispose();
  });

  it('#20 Exposure plate thumbnails store transiently in memory and clear on reset()', () => {
    const store = new StateStore();
    expect(store.getCapturedPlateThumb('cluster_j1419_a')).toBeNull();
    store.setCapturedPlateThumb('cluster_j1419_a', 'data:image/png;base64,AAAA');
    expect(store.getCapturedPlateThumb('cluster_j1419_a')).toBe('data:image/png;base64,AAAA');
    store.reset();
    expect(store.getCapturedPlateThumb('cluster_j1419_a')).toBeNull();
    store.dispose();
  });

  it('#28 Vacuum remarks respect the strict 3-per-run cap and provide warm/cold dry copy pools', () => {
    const store = new StateStore();
    expect(store.getState().vacuumRemarksShown).toBe(0);
    expect(store.incrementVacuumRemarks()).toBe(1);
    expect(store.incrementVacuumRemarks()).toBe(2);
    expect(store.incrementVacuumRemarks()).toBe(3);
    expect(store.incrementVacuumRemarks()).toBe(3);
    expect(uiCopy.sky.vacuumRemarks.maxPerRun).toBe(3);
    expect(uiCopy.sky.vacuumRemarks.panWarm.length).toBeGreaterThanOrEqual(2);
    expect(uiCopy.sky.vacuumRemarks.zoomCold.length).toBeGreaterThanOrEqual(2);
    store.dispose();
  });
});
