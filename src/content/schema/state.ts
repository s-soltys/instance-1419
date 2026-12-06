/** Content schema types (shapes of content JSON). The engine imports these; content never imports the engine. */

export type GameMode = 'boot' | 'waking_3d' | 'dream_2d' | 'ending';

export type AuditOutcome = 'none' | 'pruned' | 'held';
