export type ItemDoSitemap = { caminho: string; lastmod?: string }

function origemDe(valor: string | undefined): string | undefined {
  const texto = valor?.trim()
  if (!texto) return undefined
  try {
    const url = new URL(texto)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return undefined
    return url.origin
  } catch {
    return undefined
  }
}

/** Domínio do painel quando existe; senão o host em que o Google pediu o arquivo. */
export function origemPublica(urlDoTenant: string | undefined, origemDoPedido: string): string {
  return origemDe(urlDoTenant) || origemDe(origemDoPedido) || origemDoPedido.replace(/\/+$/, '')
}

function escapar(texto: string): string {
  return texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export function xmlDoSitemap(origem: string, itens: readonly ItemDoSitemap[]): string {
  const base = origem.replace(/\/+$/, '')
  const urls = itens
    .map((item) => {
      const caminho = item.caminho.startsWith('/') ? item.caminho : `/${item.caminho}`
      const dia = item.lastmod && /^\d{4}-\d{2}-\d{2}$/.test(item.lastmod) ? item.lastmod : undefined
      const lastmod = dia ? `\n    <lastmod>${dia}</lastmod>` : ''
      return `  <url>\n    <loc>${escapar(`${base}${caminho}`)}</loc>${lastmod}\n  </url>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

export function textoDoRobots(origem: string): string {
  const base = origem.replace(/\/+$/, '')
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${base}/sitemap.xml`, ''].join('\n')
}

const cacheCurto = 'public, max-age=60, stale-while-revalidate=300'

export const cabecalhosDoXml = {
  'Content-Type': 'application/xml; charset=utf-8',
  'Cache-Control': cacheCurto,
}

export const cabecalhosDoRobots = {
  'Content-Type': 'text/plain; charset=utf-8',
  'Cache-Control': cacheCurto,
}
