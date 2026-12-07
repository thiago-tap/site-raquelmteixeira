/// <reference types="astro/client" />

interface Window {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  __tagsGoogleCarregadas?: boolean
  __carregarTagsGoogle?: () => void
}

interface ImportMetaEnv {
  readonly SITE_VITRINE_URL?: string
  readonly SITE_TENANT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
