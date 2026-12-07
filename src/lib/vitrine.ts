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
    imagemSocial?: { url?: string; fontesAoVivo?: { base?: { src: string }; computador?: { src: string } } }
  }
  fotos?: {
    'sobre-retrato'?: {
      imagem?: { url?: string; fontesAoVivo?: { base?: { src: string }; computador?: { src: string } } }
    }
  }
  inicio?: {
    especialidade?: string
    frase?: string
  }
  sobre?: {
    titulo?: string
    subtitulo?: string
    resumo?: string
    apresentacao?: string
    estilo?: string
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

function aindaSeedFotografo(dados: Vitrine): boolean {
  const texto = `${dados.identidade?.especialidade || ''} ${dados.inicio?.especialidade || ''} ${dados.sobre?.resumo || ''}`
  return /fotografia|fotógrafo|fotografa/i.test(texto)
}

function mesclarComFallback(dados: Vitrine): Vitrine {
  const seedFoto = aindaSeedFotografo(dados)
  const identidade = seedFoto
    ? {
        ...fallback.identidade,
        cidade: dados.identidade?.cidade?.trim() || fallback.identidade?.cidade,
        uf: dados.identidade?.uf?.trim() || fallback.identidade?.uf,
      }
    : { ...fallback.identidade, ...dados.identidade }

  const inicio = seedFoto
    ? { ...fallback.inicio }
    : { ...fallback.inicio, ...dados.inicio }

  const sobre = seedFoto
    ? { ...fallback.sobre }
    : { ...fallback.sobre, ...dados.sobre }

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
      },
      instagram: { ...fallback.contato?.instagram, ...dados.contato?.instagram },
      email: dados.contato?.email || fallback.contato?.email,
    },
  }
}

export async function buscarVitrine(): Promise<Vitrine> {
  const url = typeof import.meta.env.SITE_VITRINE_URL === 'string' ? import.meta.env.SITE_VITRINE_URL : ''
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
  return areas.map((area) => {
    const pacote = dados.pacotes?.find((p) => areaPorPacoteNome(p.nome)?.slug === area.slug)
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
}
