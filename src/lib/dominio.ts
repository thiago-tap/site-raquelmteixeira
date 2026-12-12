/** Endereço público do site. workers.dev e o subdomínio da plataforma redirecionam para cá. */
export const ORIGEM = 'https://raquelmteixeira.adv.br'

export const hostsQueRedirecionam = new Set([
  'www.raquelmteixeira.adv.br',
  'raquelmteixeira.estudiosites.com.br',
  'site-raquelmteixeira.catiteo.workers.dev',
])

function origemDe(valor: string | undefined): string | undefined {
  const texto = valor?.trim()
  if (!texto) return undefined
  try {
    const url = new URL(texto)
    if (url.protocol !== 'https:') return undefined
    return url.origin
  } catch {
    return undefined
  }
}

/** Domínio próprio. Ignora o host do Worker e o subdomínio da plataforma. */
export function origemCanonica(urlDoTenant?: string): string {
  const extraida = origemDe(urlDoTenant)
  if (!extraida) return ORIGEM
  try {
    const host = new URL(extraida).hostname
    if (hostsQueRedirecionam.has(host) || host.endsWith('.workers.dev')) return ORIGEM
  } catch {
    return ORIGEM
  }
  return extraida
}

export function urlCanonica(caminho: string, urlDoTenant?: string): string {
  const base = origemCanonica(urlDoTenant)
  const path = caminho.startsWith('/') ? caminho : `/${caminho}`
  return `${base}${path}`
}
