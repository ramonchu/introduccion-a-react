/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />
interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_APP_NOMBRE: string
  // añade aquí más variables según las necesites
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
