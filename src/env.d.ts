/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_NAME: string
  readonly VITE_TENANT_ID: string
  readonly VITE_MEDIA_URL: string
  readonly VITE_STATIC_URL: string
  readonly VITE_CDN_URL: string
  readonly VITE_API_URL: string
  readonly VITE_WS_URL: string
  readonly VITE_IMAGE_INLINE_SIZE_LIMIT: string
  readonly VITE_GENERATE_SOURCEMAP: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
