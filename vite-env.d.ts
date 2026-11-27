/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ASSISTANT_PROVIDER?: 'demo' | 'gemini';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
