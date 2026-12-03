/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_RECEPTION_MAPS_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
