import { platform } from '../../platform/PlatformAdapter';
import {
  MINIGAME_LAYOUT_SHELLS,
  MINIGAME_OPTICAL_GRADES,
  MINIGAME_VIEW_CATALOG,
} from '../minigames/views/minigameViewCatalog';
import { DREAM_ATMOSPHERE_FX, DREAM_PRISM_MODES, EERIE_FILTERS } from '../visual/catalog';
import {
  COSMIC_SUBJECT_OPTIONS,
  CRYO_TRANSITION_OPTIONS,
  DREAM_BIOME_OPTIONS,
  SECTION_OVERLAY_OPTIONS,
  type LiveSectionContext,
  type LiveSectionId,
} from './liveGameDetector';
import type { LiveTuneConfig } from './liveGameLooks';
import { SIBLING_PROPOSALS } from './SiblingCommsProposalRenderer';

export type VaultCategory =
  | 'minigame_concept'
  | 'minigame_shell'
  | 'minigame_lens'
  | 'dream_stage'
  | 'dream_effect'
  | 'optical_overlay';

export interface VaultCategoryMeta {
  id: VaultCategory;
  label: string;
}

export const VAULT_CATEGORIES: readonly VaultCategoryMeta[] = [
  { id: 'minigame_concept', label: 'Minigame Concepts' },
  { id: 'minigame_shell', label: 'Instrument Frames' },
  { id: 'minigame_lens', label: 'Optical Lenses' },
  { id: 'dream_stage', label: 'Dream Stages' },
  { id: 'dream_effect', label: 'Dream Effects' },
  { id: 'optical_overlay', label: 'Overlays & Transitions' },
];

export interface VisualVaultItem {
  id: string;
  category: VaultCategory;
  label: string;
  subtitle: string;
  description: string;
  originSceneId: string | null;
  originLabel: string;
  dimensionBadge: string;
  previewPatch: Partial<LiveTuneConfig>;
  previewSectionId: LiveSectionId;
  defaultParked?: boolean;
  customPreviewAction?: 'title_black_hole';
}

export interface VaultItemOverride {
  status: 'assigned' | 'parked';
  assignedSceneIds: string[];
  note: string;
  tags: string[];
  updatedAt: string;
}

export interface ResolvedVaultEntry {
  item: VisualVaultItem;
  status: 'assigned' | 'parked';
  assignedSceneIds: string[];
  note: string;
  tags: string[];
  updatedAt: string | null;
}

export interface VaultFilter {
  mode: 'parked' | 'all';
  category?: VaultCategory | 'all';
  query?: string;
}

function buildVaultCatalog(): VisualVaultItem[] {
  const items: VisualVaultItem[] = [];

  items.push({
    id: 'cosmic:title_black_hole',
    category: 'optical_overlay',
    label: 'Relativistic Black Hole (Title Event Horizon)',
    subtitle: 'Parked from Title Screen (0.70×, 18° offset)',
    description: 'Real-time relativistic gravitational-lensing black hole moved out of Title Screen for future reuse.',
    originSceneId: 'title',
    originLabel: 'Title Screen',
    dimensionBadge: '3D SHADER',
    previewPatch: {},
    previewSectionId: 'title',
    defaultParked: true,
    customPreviewAction: 'title_black_hole',
  });

  for (const entry of MINIGAME_VIEW_CATALOG) {
    const originSceneId = `mg_${entry.id}`;
    if (entry.hybrid) {
      items.push({
        id: `mg_concept:${entry.id}:hybrid`,
        category: 'minigame_concept',
        label: `${entry.code} · ${entry.hybrid.name}`,
        subtitle: entry.title,
        description: entry.hybrid.summary,
        originSceneId,
        originLabel: `${entry.code} · ${entry.title}`,
        dimensionBadge: '3D LIVE',
        previewPatch: {
          minigameView: 'hybrid',
          minigameShell: entry.hybrid.recommendedShell ?? 'fullbleed',
        },
        previewSectionId: 'minigame',
      });
    }
    for (const c of entry.choices) {
      if (c.key === '0') continue;
      items.push({
        id: `mg_concept:${entry.id}:${c.key}`,
        category: 'minigame_concept',
        label: `${entry.code} ${c.badge} · ${c.name}`,
        subtitle: entry.title,
        description: c.summary,
        originSceneId,
        originLabel: `${entry.code} · ${entry.title}`,
        dimensionBadge: c.dimension,
        previewPatch: {
          minigameView: c.key,
          ...(c.recommendedShell ? { minigameShell: c.recommendedShell } : {}),
        },
        previewSectionId: 'minigame',
      });
    }
    for (const c of entry.vaultConcepts ?? []) {
      items.push({
        id: `mg_concept:${entry.id}:${c.key}`,
        category: 'minigame_concept',
        label: `${entry.code} ${c.badge} · ${c.name}`,
        subtitle: `${entry.title} (Moved to Vault)`,
        description: c.summary,
        originSceneId,
        originLabel: `${entry.code} · ${entry.title}`,
        dimensionBadge: c.dimension,
        previewPatch: {
          minigameView: c.key,
          ...(c.recommendedShell ? { minigameShell: c.recommendedShell } : {}),
        },
        previewSectionId: 'minigame',
        defaultParked: true,
      });
    }
  }

  for (const shell of MINIGAME_LAYOUT_SHELLS) {
    if (shell.id === 'fullbleed') continue;
    items.push({
      id: `mg_shell:${shell.id}`,
      category: 'minigame_shell',
      label: `${shell.badge} · ${shell.label}`,
      subtitle: 'Reusable Instrument Frame',
      description: shell.shortDesc,
      originSceneId: null,
      originLabel: 'Minigames (Shared Frame)',
      dimensionBadge: 'FRAME',
      previewPatch: { minigameShell: shell.id },
      previewSectionId: 'minigame',
    });
  }

  for (const grade of MINIGAME_OPTICAL_GRADES) {
    if (grade.id === 'zeiss') continue;
    items.push({
      id: `mg_lens:${grade.id}`,
      category: 'minigame_lens',
      label: grade.label.replace(/^✦\s*/, ''),
      subtitle: 'Minigame Optical Lens Shader',
      description: grade.shortDesc,
      originSceneId: null,
      originLabel: 'Minigames (3D Lens Grade)',
      dimensionBadge: 'LENS',
      previewPatch: { minigameGrade: grade.id },
      previewSectionId: 'minigame',
    });
  }

  for (const biome of DREAM_BIOME_OPTIONS) {
    if (biome.id === 'original_2d') continue;
    items.push({
      id: `dream_stage:${biome.id}`,
      category: 'dream_stage',
      label: biome.label.replace(/^3D\s*·\s*/, ''),
      subtitle: 'Decoupled 3D Dream Stage',
      description: 'Standalone 3D environment geometry compatible with any Dream Effect.',
      originSceneId: 'dream_hub_s1',
      originLabel: 'Dream Worlds',
      dimensionBadge: 'STAGE',
      previewPatch: { dreamBiome: biome.id },
      previewSectionId: 'dream_hub',
    });
  }

  for (const flt of EERIE_FILTERS) {
    items.push({
      id: `dream_filter:${flt.id}`,
      category: 'dream_effect',
      label: flt.label,
      subtitle: 'Decoupled Dream Post-Process Shader',
      description: flt.shortDesc,
      originSceneId: 'dream_hub_s1',
      originLabel: 'Dream Worlds',
      dimensionBadge: 'SHADER',
      previewPatch: { dreamFilter: flt.id },
      previewSectionId: 'dream_hub',
    });
  }

  for (const atmo of DREAM_ATMOSPHERE_FX) {
    if (atmo.id === 'none') continue;
    items.push({
      id: `dream_atmo:${atmo.id}`,
      category: 'dream_effect',
      label: atmo.label.replace(/^Atmos:\s*/, ''),
      subtitle: 'Dream Atmosphere Layer',
      description: 'Floating environmental particle/phenomenon layer independent of stage.',
      originSceneId: 'dream_hub_s1',
      originLabel: 'Dream Worlds',
      dimensionBadge: 'ATMOS',
      previewPatch: { dreamAtmosphere: atmo.id },
      previewSectionId: 'dream_hub',
    });
  }

  for (const lens of DREAM_PRISM_MODES) {
    if (lens.id === 0) continue;
    items.push({
      id: `dream_lens:${lens.id}`,
      category: 'dream_effect',
      label: lens.label.replace(/^Lens:\s*/, ''),
      subtitle: 'Dream Camera Distortion Lens',
      description: 'Standalone geometric lens warp decoupled from the 3D dream stage.',
      originSceneId: 'dream_hub_s1',
      originLabel: 'Dream Worlds',
      dimensionBadge: 'LENS',
      previewPatch: { dreamLens: lens.id },
      previewSectionId: 'dream_hub',
    });
  }

  for (const [secKey, list] of Object.entries(SECTION_OVERLAY_OPTIONS)) {
    const secId = secKey as keyof typeof SECTION_OVERLAY_OPTIONS;
    for (const opt of list) {
      if (opt.id === 'none') continue;
      const patch: Partial<LiveTuneConfig> =
        secId === 'sky_optics'
          ? { skyOverlay: opt.id }
          : secId === 'dream_dialogue'
            ? { dreamPortraitOverlay: opt.id }
            : secId === 'hibernation'
              ? { cryoOverlay: opt.id }
              : { overseerOverlay: opt.id };
      items.push({
        id: `overlay:${secId}:${opt.id}`,
        category: 'optical_overlay',
        label: opt.label,
        subtitle: `Overlay (${secId})`,
        description: 'Reusable canvas optical overlay layer.',
        originSceneId:
          secId === 'sky_optics' ? 'sky_s1' : secId === 'hibernation' ? 'cryo_sleep' : null,
        originLabel: secId.replace(/_/g, ' '),
        dimensionBadge: 'OVERLAY',
        previewPatch: patch,
        previewSectionId: secId,
      });
    }
  }

  for (const prop of SIBLING_PROPOSALS) {
    if (prop.id === 'none') continue;
    items.push({
      id: `sibling:${prop.id}`,
      category: 'optical_overlay',
      label: prop.label,
      subtitle: 'Sibling Comms Signal Overlay',
      description: prop.desc,
      originSceneId: 'comms_hub',
      originLabel: 'Sibling Comms',
      dimensionBadge: 'SIGNAL',
      previewPatch: { siblingOverlay: prop.id },
      previewSectionId: 'sibling_comms',
    });
  }

  for (const subj of COSMIC_SUBJECT_OPTIONS) {
    if (subj.id === 'original') continue;
    items.push({
      id: `cosmic:${subj.id}`,
      category: 'optical_overlay',
      label: subj.label,
      subtitle: '3D Cosmic Background Subject',
      description: 'Reusable 3D astronomical backdrop.',
      originSceneId: 'cryo_sleep',
      originLabel: 'Cryo & Transitions',
      dimensionBadge: '3D BG',
      previewPatch: { cryoSubject: subj.id },
      previewSectionId: 'hibernation',
    });
  }

  for (const tr of CRYO_TRANSITION_OPTIONS) {
    if (tr.id === 'original') continue;
    items.push({
      id: `transition:${tr.id}`,
      category: 'optical_overlay',
      label: tr.label,
      subtitle: 'Screen Transition Shader',
      description: 'Reusable scene transition effect.',
      originSceneId: 'cryo_sleep',
      originLabel: 'Cryo & Transitions',
      dimensionBadge: 'TRANSITION',
      previewPatch: { cryoTransition: tr.id },
      previewSectionId: 'hibernation',
    });
  }

  return items;
}

export const VISUAL_VAULT_CATALOG: readonly VisualVaultItem[] = buildVaultCatalog();
const CATALOG_BY_ID = new Map(VISUAL_VAULT_CATALOG.map((item) => [item.id, item]));

export function findVaultItem(id: string): VisualVaultItem | undefined {
  return CATALOG_BY_ID.get(id);
}

/** Finds the parkable Visual Vault entry matching whatever non-default visual is active. */
export function findMatchingVaultItem(
  ctx: LiveSectionContext,
  cfg: LiveTuneConfig,
): VisualVaultItem | undefined {
  if (ctx.id === 'minigame' && ctx.activeMinigameId) {
    if (cfg.minigameView !== '0') {
      const concept = CATALOG_BY_ID.get(`mg_concept:${ctx.activeMinigameId}:${cfg.minigameView}`);
      if (concept) return concept;
    }
    if ((cfg.minigameView === 'b' || cfg.minigameView === 'c') && cfg.minigameGrade !== 'zeiss') {
      return CATALOG_BY_ID.get(`mg_lens:${cfg.minigameGrade}`);
    }
    if (cfg.minigameShell !== 'fullbleed') {
      return CATALOG_BY_ID.get(`mg_shell:${cfg.minigameShell}`);
    }
    return undefined;
  }
  if (ctx.id === 'dream_hub') {
    if (cfg.dreamBiome !== 'original_2d') return CATALOG_BY_ID.get(`dream_stage:${cfg.dreamBiome}`);
    if (cfg.dreamAtmosphere !== 'none') return CATALOG_BY_ID.get(`dream_atmo:${cfg.dreamAtmosphere}`);
    if (cfg.dreamLens !== 0) return CATALOG_BY_ID.get(`dream_lens:${cfg.dreamLens}`);
    if (cfg.dreamFilter !== 'velvet_phosphene') return CATALOG_BY_ID.get(`dream_filter:${cfg.dreamFilter}`);
    return undefined;
  }
  if (ctx.id === 'sibling_comms' && cfg.siblingOverlay !== 'none') {
    return CATALOG_BY_ID.get(`sibling:${cfg.siblingOverlay}`);
  }
  if (ctx.id === 'sky_optics' && cfg.skyOverlay !== 'none') {
    return CATALOG_BY_ID.get(`overlay:sky_optics:${cfg.skyOverlay}`);
  }
  if (ctx.id === 'dream_dialogue' && cfg.dreamPortraitOverlay !== 'none') {
    return CATALOG_BY_ID.get(`overlay:dream_dialogue:${cfg.dreamPortraitOverlay}`);
  }
  if (ctx.id === 'overseer_audit' && cfg.overseerOverlay !== 'none') {
    return CATALOG_BY_ID.get(`overlay:overseer_briefing:${cfg.overseerOverlay}`);
  }
  if (ctx.id === 'hibernation') {
    if (cfg.cryoSubject !== 'original') return CATALOG_BY_ID.get(`cosmic:${cfg.cryoSubject}`);
    if (cfg.cryoOverlay !== 'none') return CATALOG_BY_ID.get(`overlay:hibernation:${cfg.cryoOverlay}`);
    if (cfg.cryoTransition !== 'original') return CATALOG_BY_ID.get(`transition:${cfg.cryoTransition}`);
  }
  return undefined;
}

const VAULT_STORAGE_KEY = 'i1419_visual_vault_v1';

export class VisualVaultStore {
  private readonly overrides: Record<string, VaultItemOverride>;
  private readonly storageKey: string;

  constructor(storageKey = VAULT_STORAGE_KEY) {
    this.storageKey = platform.scopedStorageName(storageKey);
    this.overrides = this.load();
  }

  private load(): Record<string, VaultItemOverride> {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return {};
      const parsed = JSON.parse(raw) as unknown;
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, VaultItemOverride>) : {};
    } catch {
      return {};
    }
  }

  private save(): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.overrides));
    } catch {
      // Storage may be disabled in sandboxed contexts.
    }
  }

  getItemState(id: string): ResolvedVaultEntry | undefined {
    const item = CATALOG_BY_ID.get(id);
    if (!item) return undefined;
    const ov = this.overrides[id];
    const defaultStatus = item.defaultParked ? 'parked' : 'assigned';
    const defaultAssigned = item.defaultParked || !item.originSceneId ? [] : [item.originSceneId];
    return {
      item,
      status: ov?.status ?? defaultStatus,
      assignedSceneIds: ov ? [...ov.assignedSceneIds] : defaultAssigned,
      note: ov?.note ?? '',
      tags: ov ? [...ov.tags] : [],
      updatedAt: ov?.updatedAt ?? null,
    };
  }

  isParked(id: string): boolean {
    const ov = this.overrides[id];
    if (ov) return ov.status === 'parked';
    return Boolean(CATALOG_BY_ID.get(id)?.defaultParked);
  }

  parkedCount(): number {
    let count = 0;
    for (const item of VISUAL_VAULT_CATALOG) {
      if (this.isParked(item.id)) count++;
    }
    return count;
  }

  parkedCountForScene(sceneId: string): number {
    let count = 0;
    for (const item of VISUAL_VAULT_CATALOG) {
      if (item.originSceneId === sceneId && this.isParked(item.id)) count++;
    }
    return count;
  }

  listParked(): ResolvedVaultEntry[] {
    return this.listAll({ mode: 'parked' });
  }

  listAll(filter: VaultFilter = { mode: 'all' }): ResolvedVaultEntry[] {
    const q = (filter.query ?? '').trim().toLowerCase();
    const out: ResolvedVaultEntry[] = [];
    for (const item of VISUAL_VAULT_CATALOG) {
      const resolved = this.getItemState(item.id)!;
      if (filter.mode === 'parked' && resolved.status !== 'parked') continue;
      if (filter.category && filter.category !== 'all' && item.category !== filter.category) continue;
      if (q) {
        const hay = `${item.label} ${item.subtitle} ${item.description} ${item.originLabel} ${resolved.note} ${resolved.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }
      out.push(resolved);
    }
    return out;
  }

  parkItem(
    id: string,
    opts: { sourceSceneId?: string; note?: string; tags?: string[] } = {},
  ): ResolvedVaultEntry | undefined {
    const existing = this.getItemState(id);
    if (!existing) return undefined;
    const assignedSceneIds = opts.sourceSceneId
      ? existing.assignedSceneIds.filter((s) => s !== opts.sourceSceneId)
      : [...existing.assignedSceneIds];
    this.overrides[id] = {
      status: 'parked',
      assignedSceneIds,
      note: opts.note !== undefined ? opts.note : existing.note,
      tags: opts.tags !== undefined ? [...opts.tags] : existing.tags,
      updatedAt: new Date().toISOString(),
    };
    this.save();
    return this.getItemState(id);
  }

  assignItem(id: string, targetSceneId: string, note?: string): ResolvedVaultEntry | undefined {
    const existing = this.getItemState(id);
    if (!existing) return undefined;
    const nextAssigned = existing.assignedSceneIds.includes(targetSceneId)
      ? existing.assignedSceneIds
      : [...existing.assignedSceneIds, targetSceneId];
    this.overrides[id] = {
      status: 'assigned',
      assignedSceneIds: nextAssigned,
      note: note !== undefined ? note : existing.note,
      tags: existing.tags,
      updatedAt: new Date().toISOString(),
    };
    this.save();
    return this.getItemState(id);
  }

  restoreToOrigin(id: string): ResolvedVaultEntry | undefined {
    const item = CATALOG_BY_ID.get(id);
    if (!item) return undefined;
    delete this.overrides[id];
    this.save();
    return this.getItemState(id);
  }

  updateNote(id: string, note: string, tags?: string[]): ResolvedVaultEntry | undefined {
    const existing = this.getItemState(id);
    if (!existing) return undefined;
    this.overrides[id] = {
      status: existing.status,
      assignedSceneIds: existing.assignedSceneIds,
      note,
      tags: tags !== undefined ? [...tags] : existing.tags,
      updatedAt: new Date().toISOString(),
    };
    this.save();
    return this.getItemState(id);
  }

  clearAll(): void {
    for (const key of Object.keys(this.overrides)) delete this.overrides[key];
    try {
      localStorage.removeItem(this.storageKey);
    } catch {
      // ignore
    }
  }
}
