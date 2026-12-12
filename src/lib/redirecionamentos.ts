import { ORIGEM } from './dominio'

const ARTIGO_TEA = '/conteudo/transtorno-do-espectro-autista-tea/'
const CONTEUDO = '/conteudo/'

/** Slug antigo do WordPress → destino no site novo. A barra final não importa. */
const FIXOS: Record<string, string> = {
  '/transtorno-do-espectro-autista-tea': ARTIGO_TEA,
  '/lei-geral-de-protecao-de-dados-lgpd': CONTEUDO,
  '/usucapiao-familiar-garante-a-mesma-protecao-a-casais-homoafetivos': CONTEUDO,
  '/o-fim-das-saidas-temporarias-dos-presos-no-brasil-as-consequencias-de-tirar-a-esperanca-de-um-ser-humano':
    CONTEUDO,
  '/blog': CONTEUDO,
  '/sobre': '/#sobre',
  '/contato': '/#contato',
  '/index.html': '/',
  '/index.php': '/',
  '/feed': CONTEUDO,
  '/comments/feed': CONTEUDO,
}

const PREFIXOS = ['/author', '/tag', '/category']

/** Páginas do site que só existem com barra final. */
const COM_BARRA = new Set([
  '/familia-e-sucessoes',
  '/transito',
  '/tea-e-pcd',
  '/consumidor',
  '/privacidade',
  '/conteudo',
])

function semBarra(caminho: string): string {
  if (caminho.length > 1 && caminho.endsWith('/')) return caminho.slice(0, -1)
  return caminho
}

/** 301 das URLs do WordPress, ou 308 da página sem barra final. */
export function destinoDoCaminho(url: URL): { para: string; status: 301 | 308 } | null {
  if (url.pathname === '/' && url.searchParams.get('p') === '1') {
    return { para: '/', status: 301 }
  }

  const chave = semBarra(url.pathname)
  const fixo = FIXOS[chave]
  if (fixo) return { para: fixo, status: 301 }

  if (PREFIXOS.some((prefixo) => chave === prefixo || chave.startsWith(`${prefixo}/`))) {
    return { para: CONTEUDO, status: 301 }
  }

  if (COM_BARRA.has(url.pathname)) {
    return { para: `${url.pathname}/${url.search}`, status: 308 }
  }

  // Artigo em /conteudo/<slug>. Arquivo estático (tea.png) fica de fora.
  const artigo = /^\/conteudo\/([^/.]+)$/.exec(url.pathname)
  if (artigo) {
    return { para: `${url.pathname}/${url.search}`, status: 308 }
  }

  return null
}

export function urlDeDestino(para: string): string {
  return new URL(para, ORIGEM).toString()
}
