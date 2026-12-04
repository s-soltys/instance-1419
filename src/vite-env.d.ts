/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Build-time switch for Director tooling (`?dev=1` overlay, `?studio=1` / `?dreamstudio=1` studios).
   * Unset (dev server, GitHub Pages playtest builds) = enabled. `npm run build:release` sets it to `'0'`,
   * which statically removes those code paths and chunks from the bundle.
   */
  readonly VITE_DEV_TOOLS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
