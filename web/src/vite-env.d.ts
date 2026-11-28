/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_MODE: "interest" | "full";
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
