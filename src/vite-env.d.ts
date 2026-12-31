/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Build-time switch for the unified Director Overlay & Scene Tuner (`?dev=1`).
   * Unset (dev server, GitHub Pages playtest builds) = enabled. `npm run build:release` sets it to `'0'`,
   * which statically removes those code paths and chunks from the bundle.
   */
  readonly VITE_DEV_TOOLS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
