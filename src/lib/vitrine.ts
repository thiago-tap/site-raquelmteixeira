import { fallback } from '../data/fallback'
import { areaPorPacoteNome, areas, type AreaDef } from './areas'

/** Subconjunto do JSON público GET /api/site-vitrine/:slug */
export type Vitrine = {
  tenant?: { slug?: string; nome?: string; url?: string }
  identidade?: {
    nome?: string
    nomeDoSite?: string
    primeiroNome?: string
    fotografo?: string
    especialidade?: string
    frase?: string
    lema?: string
    cidade?: string
    uf?: string
    descricao?: string
    tituloSeo?: string
  }
  analytics?: { gaId?: string; gtmId?: string }
  marca?: {
    monograma?: { url?: string; fontesAoVivo?: { base?: { src: string }; computador?: { src: string } } }
    imagemSocial?: {
      url?: string
      largura?: number
      altura?: number
      fontesAoVivo?: { base?: { src: string }; computador?: { src: string } }
    }
  }
  fotos?: {
    'sobre-retrato'?: {
      imagem?: { url?: string; fontesAoVivo?: { base?: { src: string }; computador?: { src: string } } }
    }
  }
  inicio?: {
    especialidade?: string
    frase?: string
    comoFuncionaTitulo?: string
    comoFuncionaIntro?: string
  }
  sobre?: {
    titulo?: string
    subtitulo?: string
    resumo?: string
    apresentacao?: string
    estilo?: string
    corpo?: string
    numeros?: Array<{ valor: number; rotulo: string }>
  }
  diferenciais?: Array<{
    id: string
    titulo: string
    texto: string
    ordem: number
  }>
  comoFunciona?: Array<{
    id: string
    titulo: string
    texto: string
    detalhe?: string
    ordem: number
  }>
  faq?: Array<{
    id: string
    pergunta: string
    resposta: string
    ordem: number
  }>
  pacotes?: Array<{
    id: string
    nome: string
    ordem: number
    preco: number
    sobConsulta?: boolean
    cobertura?: string
    chamada?: string
    mensagemWhatsapp?: string
    itens: string[]
    destaque?: boolean
    selo?: string
  }>
  depoimentos?: Array<{
    id: string
    casal: string
    local?: string
    texto: string
    ordem?: number
  }>
  parcerias?: Array<{
    id: string
    nome: string
    atuacao?: string
    registro?: string
    texto?: string
    link?: string
    ordem?: number
    foto?: {
      url?: string
      alt?: string
      fontesAoVivo?: { base?: { src: string }; computador?: { src: string } }
    }
  }>
  blog?: Array<{
    id: string
    titulo: string
    descricao?: string
    data?: string
    capa?: { url?: string; alt?: string }
    capaAlt?: string
  }>
  contato?: {
    whatsapp?: { numero?: string; mensagem?: string; exibicao?: string }
    instagram?: { usuario?: string; url?: string }
    email?: string
  }
}

const CACHE_VITRINE_SEGUNDOS = 90

type CacheGlobal = {
  default?: {
    match: (req: Request) => Promise<Response | undefined>
    put: (req: Request, res: Response) => Promise<void>
  }
}

function cacheDoWorker(): CacheGlobal['default'] | undefined {
  return (globalThis as unknown as { caches?: CacheGlobal }).caches?.default
}

async function vitrineDoCache(url: string): Promise<Vitrine | null> {
  const cache = cacheDoWorker()
  if (!cache) return null
  try {
    const hit = await cache.match(new Request(url))
    if (!hit?.ok) return null
    return (await hit.json()) as Vitrine
  } catch {
    return null
  }
}

async function guardarVitrineNoCache(url: string, dados: Vitrine): Promise<void> {
  const cache = cacheDoWorker()
  if (!cache) return
  try {
    await cache.put(
      new Request(url),
      new Response(JSON.stringify(dados), {
        headers: {
          'content-type': 'application/json',
          'cache-control': `public, max-age=${CACHE_VITRINE_SEGUNDOS}`,
        },
      }),
    )
  } catch {
    /* Cache API indisponível em dev */
  }
}

const GA4 = /^G-[A-Z0-9]+$/
const GTM = /^GTM-[A-Z0-9]+$/

/** ID do painel, se for válido. Vazio ou inválido não apaga o padrão do site. */
function analyticsMesclado(dados: Vitrine): { gaId: string; gtmId: string } {
  const gaPainel = dados.analytics?.gaId?.trim() || ''
  const gtmPainel = dados.analytics?.gtmId?.trim() || ''
  return {
    gaId: GA4.test(gaPainel) ? gaPainel : fallback.analytics?.gaId || '',
    gtmId: GTM.test(gtmPainel) ? gtmPainel : '',
  }
}

const SEMENTES = {
  especialidade: ['Fotografia de casamento'],
  complemento: ['FOTOGRAFIA'],
  frase: ['O seu dia, contado com verdade e leveza.'],
  tituloSobre: ['Sobre Raquel'],
  descricaoPrefixo: 'Raquel Moreira Teixeira: fotografia de casamento em Brasília/DF',
  resumoPrefixo: 'Sou Raquel Moreira Teixeira, fotógrafo(a)',
  whatsappTrecho: 'cobertura do meu casamento',
  pacote: 'Essencial',
} as const

/**
 * Valor do painel. Igual a uma semente de fotografia conta como vazio.
 * Texto real da cliente vale mesmo se contiver “casamento”.
 */
export function textoDoPainel(
  valor: unknown,
  regra?: { exatos?: readonly string[]; prefixo?: string; contem?: string },
): string | undefined {
  if (typeof valor !== 'string') return undefined
  const texto = valor.trim()
  if (!texto) return undefined
  if (regra?.exatos?.includes(texto)) return undefined
  if (regra?.prefixo && texto.startsWith(regra.prefixo)) return undefined
  if (regra?.contem && texto.includes(regra.contem)) return undefined
  return texto
}

function pacoteDeSemente(nome: string | undefined): boolean {
  return (nome || '').trim() === SEMENTES.pacote
}

function mesclarComFallback(dados: Vitrine): Vitrine {
  const especialidade =
    textoDoPainel(dados.inicio?.especialidade, { exatos: SEMENTES.especialidade }) ||
    textoDoPainel(dados.identidade?.especialidade, { exatos: SEMENTES.especialidade })
  const frase =
    textoDoPainel(dados.inicio?.frase, { exatos: SEMENTES.frase }) ||
    textoDoPainel(dados.identidade?.frase, { exatos: SEMENTES.frase })
  const descricao = textoDoPainel(dados.identidade?.descricao, { prefixo: SEMENTES.descricaoPrefixo })
  const tituloSeo = textoDoPainel(dados.identidade?.tituloSeo)
  const tituloSobre = textoDoPainel(dados.sobre?.titulo, { exatos: SEMENTES.tituloSobre })
  const resumoSobre = textoDoPainel(dados.sobre?.resumo, { prefixo: SEMENTES.resumoPrefixo })
  const mensagemWhatsapp = textoDoPainel(dados.contato?.whatsapp?.mensagem, { contem: SEMENTES.whatsappTrecho })

  const identidade = {
    ...fallback.identidade,
    ...dados.identidade,
    especialidade: especialidade || fallback.identidade?.especialidade,
    frase: frase || fallback.identidade?.frase,
    descricao: descricao || fallback.identidade?.descricao,
    tituloSeo: tituloSeo || fallback.identidade?.tituloSeo,
    cidade: dados.identidade?.cidade?.trim() || fallback.identidade?.cidade,
    uf: dados.identidade?.uf?.trim() || fallback.identidade?.uf,
  }

  const inicio = {
    ...fallback.inicio,
    ...dados.inicio,
    especialidade: especialidade || fallback.inicio?.especialidade,
    frase: frase || fallback.inicio?.frase,
  }

  const sobre = {
    ...fallback.sobre,
    ...dados.sobre,
    titulo: tituloSobre || fallback.sobre?.titulo,
    resumo: resumoSobre || fallback.sobre?.resumo,
  }

  return {
    ...fallback,
    ...dados,
    identidade,
    inicio,
    sobre,
    diferenciais: dados.diferenciais?.length ? dados.diferenciais : fallback.diferenciais,
    comoFunciona: dados.comoFunciona?.length ? dados.comoFunciona : fallback.comoFunciona,
    faq: dados.faq?.length ? dados.faq : fallback.faq,
    pacotes: dados.pacotes && dados.pacotes.length >= 1 ? dados.pacotes : fallback.pacotes,
    depoimentos: dados.depoimentos?.length ? dados.depoimentos : fallback.depoimentos,
    contato: {
      whatsapp: {
        ...fallback.contato?.whatsapp,
        ...dados.contato?.whatsapp,
        numero: dados.contato?.whatsapp?.numero || fallback.contato?.whatsapp?.numero,
        exibicao: dados.contato?.whatsapp?.exibicao || fallback.contato?.whatsapp?.exibicao,
        mensagem: mensagemWhatsapp || fallback.contato?.whatsapp?.mensagem,
      },
      instagram: { ...fallback.contato?.instagram, ...dados.contato?.instagram },
      email: dados.contato?.email || fallback.contato?.email,
    },
    analytics: analyticsMesclado(dados),
  }
}

export async function buscarVitrine(): Promise<Vitrine> {
  const url = urlDaVitrine()
  if (!url) return fallback

  const emCache = await vitrineDoCache(url)
  if (emCache) return mesclarComFallback(emCache)

  try {
    const resposta = await fetch(url, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(2_500),
      cf: { cacheTtl: CACHE_VITRINE_SEGUNDOS, cacheEverything: true },
    } as RequestInit)
    if (!resposta.ok) return fallback
    const dados = (await resposta.json()) as Vitrine
    await guardarVitrineNoCache(url, dados)
    return mesclarComFallback(dados)
  } catch {
    return fallback
  }
}

export type ArtigoRemoto = {
  id: string
  titulo: string
  descricao: string
  data: string
  capaUrl?: string
  capaAlt?: string
  corpo: string
}

const VITRINE_PADRAO = 'https://painel.estudiosites.com.br/api/site-vitrine/raquelmteixeira'

function urlDaVitrine(): string {
  const definida = typeof import.meta.env.SITE_VITRINE_URL === 'string' ? import.meta.env.SITE_VITRINE_URL.trim() : ''
  return definida || VITRINE_PADRAO
}

/** Corpo público. 404 vira null (cai no texto do repositório). Falha de rede não inventa texto. */
export async function buscarArtigo(id: string): Promise<ArtigoRemoto | 'falha' | null> {
  const base = urlDaVitrine().replace(/\/$/, '')
  if (!base || !id) return null
  try {
    const resposta = await fetch(`${base}/artigo/${encodeURIComponent(id)}`, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(2_500),
    })
    if (resposta.status === 404) return null
    if (!resposta.ok) return 'falha'
    const dados = (await resposta.json()) as {
      id?: string
      titulo?: string
      descricao?: string
      data?: string
      corpo?: string
      capa?: { url?: string; alt?: string }
      capaAlt?: string
    }
    const corpo = typeof dados.corpo === 'string' ? dados.corpo.trim() : ''
    if (!dados.id || !dados.titulo || !corpo) return 'falha'
    const capaUrl = dados.capa?.url?.startsWith('http') ? dados.capa.url : undefined
    return {
      id: dados.id,
      titulo: dados.titulo,
      descricao: dados.descricao?.trim() || '',
      data: (dados.data || '').slice(0, 10),
      capaUrl,
      capaAlt: dados.capaAlt || dados.capa?.alt,
      corpo,
    }
  } catch {
    return 'falha'
  }
}

export function linkWhatsapp(vitrine: Vitrine, mensagemExtra?: string): string | null {
  const numero = vitrine.contato?.whatsapp?.numero?.replace(/\D/g, '')
  if (!numero) return null
  const mensagem = encodeURIComponent(
    mensagemExtra?.trim() ||
      vitrine.contato?.whatsapp?.mensagem?.trim() ||
      'Olá, Dra. Raquel! Vi o site e gostaria de conversar sobre o meu caso.',
  )
  return `https://wa.me/${numero}?text=${mensagem}`
}

export function marcaDoSite(dados: Vitrine): string {
  return (
    dados.identidade?.nome?.trim() ||
    dados.identidade?.nomeDoSite?.trim() ||
    dados.identidade?.fotografo?.trim() ||
    dados.identidade?.primeiroNome?.trim() ||
    'Raquel Moreira Teixeira'
  )
}

export function urlMidiaVitrine(foto?: {
  url?: string
  fontesAoVivo?: { base?: { src: string }; computador?: { src: string } }
}): string | undefined {
  const aoVivo = foto?.fontesAoVivo?.computador?.src || foto?.fontesAoVivo?.base?.src
  if (aoVivo?.startsWith('https://')) return aoVivo
  const url = foto?.url?.trim()
  if (url && url !== '.' && url.startsWith('https://')) return url
  return undefined
}

export function urlRetratoSobre(dados: Vitrine): string | undefined {
  return (
    urlMidiaVitrine(dados.fotos?.['sobre-retrato']?.imagem) ||
    urlMidiaVitrine(dados.marca?.monograma)
  )
}

/** Áreas estáticas enriquecidas com pacotes da vitrine quando houver match. */
export function areasParaHome(dados: Vitrine): Array<AreaDef & { pacoteId?: string }> {
  return areas
    .map((area) => {
      const pacote = dados.pacotes?.find((p) => !pacoteDeSemente(p.nome) && areaPorPacoteNome(p.nome)?.slug === area.slug)
      if (!pacote) return area
      return {
        ...area,
        pacoteId: pacote.id,
        nome: area.nome,
        resumo: area.resumo,
        paragrafos: area.paragrafos,
        mensagemWhatsapp: pacote.mensagemWhatsapp?.trim() || area.mensagemWhatsapp,
        resolve:
          pacote.itens && pacote.itens.length >= area.resolve.length ? pacote.itens : area.resolve,
      }
    })
    .sort((a, b) => a.ordem - b.ordem)
}
