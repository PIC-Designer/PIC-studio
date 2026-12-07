/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PIC_LIBRARY_COMMIT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
