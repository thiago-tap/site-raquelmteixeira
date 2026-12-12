import { fallback } from '../data/fallback'
import { areaPorPacoteNome, areaPorSlug, areas, type AreaDef } from './areas'

/** Subconjunto do JSON público GET /api/site-vitrine/:slug */
export type Vitrine = {
  geradoEm?: string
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
    registroProfissional?: string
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
    selos?: Array<{ linha?: string; destaque?: string }>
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
    apoio?: string
    descricao?: string
    etapas?: Array<{ titulo?: string; texto?: string }>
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
    telefone?: { numero?: string; exibicao?: string }
    whatsappAdicional?: { numero?: string; exibicao?: string; rotulo?: string }
    redes?: Array<{ rotulo?: string; url?: string }>
    endereco?: { linha?: string; complemento?: string; cidade?: string; uf?: string; cep?: string }
  }
  rodape?: { aviso?: string; citacao?: string; citacaoFonte?: string }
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

function instanteDaVitrine(valor: string | undefined): number | undefined {
  if (!valor) return undefined
  const instante = Date.parse(valor)
  return Number.isFinite(instante) ? instante : undefined
}

async function guardarVitrineNoCache(url: string, dados: Vitrine): Promise<void> {
  const cache = cacheDoWorker()
  if (!cache) return
  try {
    const guardado = await vitrineDoCache(url)
    const novo = instanteDaVitrine(dados.geradoEm)
    const atual = instanteDaVitrine(guardado?.geradoEm)
    if (novo !== undefined && atual !== undefined && novo < atual) return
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

export const SEMENTES = {
  especialidade: ['Fotografia de casamento'],
  complemento: ['FOTOGRAFIA'],
  frase: ['O seu dia, contado com verdade e leveza.'],
  tituloSobre: ['Sobre Raquel'],
  descricao: [
    'Raquel Moreira Teixeira: fotografia de casamento em Brasília/DF. Pacotes, portfólio e conversa pelo WhatsApp.',
  ],
  resumo: [
    'Sou Raquel Moreira Teixeira, fotógrafo(a) de casamentos em Brasília. Registro o que importa: olhar, gesto e a história do casal — sem pose forçada.',
  ],
  whatsapp: ['Olá, Raquel! Vi seu site e gostaria de saber mais sobre a cobertura do meu casamento.'],
  pacote: 'Essencial',
} as const

/**
 * Valor do painel. Só a semente inteira, igual ao texto, conta como vazia.
 * Um texto da cliente que apenas começa igual ou cita “casamento” permanece.
 */
export function textoDoPainel(valor: unknown, regra?: { exatos?: readonly string[] }): string | undefined {
  if (typeof valor !== 'string') return undefined
  const texto = valor.trim()
  if (!texto) return undefined
  if (regra?.exatos?.includes(texto)) return undefined
  return texto
}

function textoOu(valor: unknown, exatos: readonly string[], reserva: string | undefined): string | undefined {
  return textoDoPainel(valor, { exatos }) || reserva
}

function pacoteDeSemente(nome: string | undefined): boolean {
  return (nome || '').trim().toLowerCase() === SEMENTES.pacote.toLowerCase()
}

function pacoteEmpacotado(pacote: NonNullable<Vitrine['pacotes']>[number]): boolean {
  const reserva = fallback.pacotes?.find((item) => item.id === pacote.id)
  if (!reserva || reserva.nome.trim().toLowerCase() !== pacote.nome.trim().toLowerCase()) return false
  const itens = (lista: string[] | undefined) => (lista ?? []).map((item) => item.trim()).filter(Boolean).join('\n')
  return (
    (pacote.cobertura || '').trim() === (reserva.cobertura || '').trim() &&
    (pacote.chamada || '').trim() === (reserva.chamada || '').trim() &&
    (pacote.mensagemWhatsapp || '').trim() === (reserva.mensagemWhatsapp || '').trim() &&
    !pacote.apoio?.trim() &&
    !pacote.descricao?.trim() &&
    !(pacote.etapas ?? []).some((etapa) => etapa.titulo?.trim() && etapa.texto?.trim()) &&
    itens(pacote.itens) === itens(reserva.itens)
  )
}

function enderecoDoPainel(endereco: NonNullable<Vitrine['contato']>['endereco']) {
  const linha = endereco?.linha?.trim() || undefined
  const complemento = endereco?.complemento?.trim() || undefined
  const cidade = endereco?.cidade?.trim() || undefined
  const uf = endereco?.uf?.trim() || undefined
  const cep = endereco?.cep?.trim() || undefined
  if (!linha && !complemento && !cidade && !uf && !cep) return undefined
  return { linha, complemento, cidade, uf, cep }
}

export function mesclarComFallback(dados: Vitrine): Vitrine {
  const identidade = {
    ...fallback.identidade,
    ...dados.identidade,
    especialidade: textoOu(dados.identidade?.especialidade, SEMENTES.especialidade, fallback.identidade?.especialidade),
    frase: textoOu(dados.identidade?.frase, SEMENTES.frase, fallback.identidade?.frase),
    descricao: textoOu(dados.identidade?.descricao, SEMENTES.descricao, fallback.identidade?.descricao),
    tituloSeo: textoDoPainel(dados.identidade?.tituloSeo) || fallback.identidade?.tituloSeo,
    cidade: textoDoPainel(dados.identidade?.cidade) || fallback.identidade?.cidade,
    uf: textoDoPainel(dados.identidade?.uf) || fallback.identidade?.uf,
  }

  const inicio = {
    ...fallback.inicio,
    ...dados.inicio,
    especialidade: textoOu(dados.inicio?.especialidade, SEMENTES.especialidade, fallback.inicio?.especialidade),
    frase: textoOu(dados.inicio?.frase, SEMENTES.frase, fallback.inicio?.frase),
    comoFuncionaTitulo: textoDoPainel(dados.inicio?.comoFuncionaTitulo),
    comoFuncionaIntro: textoDoPainel(dados.inicio?.comoFuncionaIntro),
  }

  const sobre = {
    ...fallback.sobre,
    ...dados.sobre,
    titulo: textoOu(dados.sobre?.titulo, SEMENTES.tituloSobre, fallback.sobre?.titulo),
    subtitulo: textoOu(dados.sobre?.subtitulo, SEMENTES.complemento, fallback.sobre?.subtitulo),
    resumo: textoOu(dados.sobre?.resumo, SEMENTES.resumo, fallback.sobre?.resumo),
    corpo: textoDoPainel(dados.sobre?.corpo, { exatos: SEMENTES.resumo }),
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
        mensagem: textoOu(dados.contato?.whatsapp?.mensagem, SEMENTES.whatsapp, fallback.contato?.whatsapp?.mensagem),
      },
      instagram: { ...fallback.contato?.instagram, ...dados.contato?.instagram },
      email: dados.contato?.email || fallback.contato?.email,
      telefone: dados.contato?.telefone?.numero?.trim()
        ? {
            numero: dados.contato.telefone.numero.trim(),
            exibicao: dados.contato.telefone.exibicao?.trim() || undefined,
          }
        : undefined,
      whatsappAdicional: dados.contato?.whatsappAdicional?.numero?.trim()
        ? {
            numero: dados.contato.whatsappAdicional.numero.trim(),
            exibicao: dados.contato.whatsappAdicional.exibicao?.trim() || undefined,
            rotulo: dados.contato.whatsappAdicional.rotulo?.trim() || undefined,
          }
        : undefined,
      redes: (dados.contato?.redes ?? [])
        .map((rede) => ({ rotulo: rede.rotulo?.trim() ?? '', url: rede.url?.trim() ?? '' }))
        .filter((rede) => rede.rotulo && rede.url.startsWith('https://')),
      endereco: enderecoDoPainel(dados.contato?.endereco),
    },
    rodape: {
      aviso: dados.rodape?.aviso?.trim() || undefined,
      citacao: dados.rodape?.citacao?.trim() || undefined,
      citacaoFonte: dados.rodape?.citacaoFonte?.trim() || undefined,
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

export type AreaPublica = {
  slug: string
  rota: string
  nome: string
  /** Rótulo curto do menu e do rodapé. */
  rotuloMenu: string
  resumo: string
  headline: string
  apoio: string
  paragrafos?: string[]
  resolve: string[]
  etapas: Array<{ titulo: string; texto: string }>
  mensagemWhatsapp: string
  temPagina: boolean
  ordem: number
  pacoteId?: string
}

function deAreaEstatica(area: AreaDef, pacoteId?: string): AreaPublica {
  return {
    slug: area.slug,
    rota: area.rota,
    nome: area.nome,
    rotuloMenu: area.aliases[0] || area.nome,
    resumo: area.resumo,
    headline: area.headline,
    apoio: area.apoio,
    paragrafos: area.paragrafos,
    resolve: area.resolve,
    etapas: area.etapas,
    mensagemWhatsapp: area.mensagemWhatsapp,
    temPagina: area.temPagina,
    ordem: area.ordem,
    pacoteId,
  }
}

function coberturaPropria(
  pacote: { id?: string; nome?: string; cobertura?: string },
  estatica?: AreaDef,
): string | undefined {
  const cobertura = pacote.cobertura?.trim()
  if (!cobertura) return undefined
  const reserva = fallback.pacotes?.find(
    (item) => item.id === pacote.id || item.nome.trim().toLowerCase() === (pacote.nome || '').trim().toLowerCase(),
  )
  if (reserva && cobertura === reserva.cobertura?.trim()) return undefined
  if (estatica && (cobertura === estatica.resumo || cobertura === estatica.apoio)) return undefined
  return cobertura
}

function chamadaPropria(pacote: { nome?: string; chamada?: string }, estatica?: AreaDef): string | undefined {
  const chamada = pacote.chamada?.trim()
  if (!chamada) return undefined
  const nome = pacote.nome?.trim().toLowerCase() ?? ''
  if (chamada.toLowerCase() === nome) return undefined
  if (!estatica) return chamada
  if (chamada.toLowerCase() === estatica.nome.toLowerCase()) return undefined
  if (estatica.aliases.some((alias) => alias.toLowerCase() === chamada.toLowerCase())) return undefined
  return chamada
}

function areaDoPacote(pacote: NonNullable<Vitrine['pacotes']>[number], indice: number): AreaPublica {
  const estatica = areaPorPacoteNome(pacote.nome) || areaPorSlug(pacote.id)
  const base = estatica ? deAreaEstatica(estatica, pacote.id) : undefined
  const nome = pacote.nome?.trim() || base?.nome || 'Área'
  const chamada = chamadaPropria(pacote, estatica)
  const cobertura = coberturaPropria(pacote, estatica)
  const descricao = pacote.descricao?.trim()
  const etapas = (pacote.etapas ?? [])
    .map((etapa) => ({ titulo: etapa.titulo?.trim() ?? '', texto: etapa.texto?.trim() ?? '' }))
    .filter((etapa) => etapa.titulo && etapa.texto)
  const doPainel = Boolean(pacote.apoio?.trim() || descricao || etapas.length || chamada || cobertura)
  if (base && !doPainel) {
    return {
      ...base,
      mensagemWhatsapp: pacote.mensagemWhatsapp?.trim() || base.mensagemWhatsapp,
      resolve: pacote.itens?.length ? pacote.itens : base.resolve,
      ordem: pacote.ordem ?? base.ordem,
    }
  }
  return {
    slug: estatica?.slug ?? pacote.id,
    rota: estatica?.rota ?? '/#contato',
    nome: estatica ? estatica.nome : nome,
    rotuloMenu: estatica?.aliases[0] || nome,
    resumo: chamada || cobertura || base?.resumo || '',
    headline: chamada || base?.headline || nome,
    apoio: pacote.apoio?.trim() || base?.apoio || cobertura || '',
    paragrafos: descricao ? descricao.split(/\n\n+/).filter(Boolean) : base?.paragrafos,
    resolve: pacote.itens?.length ? pacote.itens : base?.resolve ?? [],
    etapas: etapas.length ? etapas : base?.etapas ?? [],
    mensagemWhatsapp: pacote.mensagemWhatsapp?.trim() || base?.mensagemWhatsapp || '',
    temPagina: Boolean(estatica?.temPagina),
    ordem: pacote.ordem ?? base?.ordem ?? indice + 1,
    pacoteId: pacote.id,
  }
}

/**
 * Cards, menu, rodapé e páginas de área saem dos pacotes do painel.
 * O pacote-semente de fotografia é ignorado. Sem pacote real, vale lib/areas.ts.
 * Pacote que casa com uma área existente mantém a URL atual.
 */
export function areasPublicadas(dados: Vitrine): AreaPublica[] {
  const pacotes = (dados.pacotes ?? []).filter(
    (pacote) => !pacoteDeSemente(pacote.nome) && pacote.nome?.trim() && !pacoteEmpacotado(pacote),
  )
  if (pacotes.length === 0) return areas.map((area) => deAreaEstatica(area))
  const vistos = new Set<string>()
  const publicados: AreaPublica[] = []
  for (const area of pacotes.map(areaDoPacote).sort((a, b) => a.ordem - b.ordem)) {
    if (vistos.has(area.slug)) continue
    vistos.add(area.slug)
    publicados.push(area)
  }
  return publicados
}

/** Página de uma URL já publicada. Se o pacote não cobre o slug, fica o texto de lib/areas.ts. */
export function areaPublicada(dados: Vitrine, slug: string): AreaPublica | undefined {
  return areasPublicadas(dados).find((area) => area.slug === slug && area.temPagina) || areas.filter((area) => area.slug === slug).map((area) => deAreaEstatica(area))[0]
}

/** @deprecated use areasPublicadas */
export function areasParaHome(dados: Vitrine): AreaPublica[] {
  return areasPublicadas(dados)
}

export function linkWhatsappNumero(numero: string | undefined, mensagem?: string): string | null {
  const digitos = numero?.replace(/\D/g, '')
  if (!digitos) return null
  const texto = encodeURIComponent(mensagem?.trim() || 'Olá, Dra. Raquel! Vi o site e gostaria de conversar sobre o meu caso.')
  return `https://wa.me/${digitos}?text=${texto}`
}

/** Número adicional do painel, só quando vira um link wa.me. Sem dígitos, devolve null. */
export function whatsappAdicionalVisivel(
  dados: Vitrine,
): { href: string; exibicao: string } | null {
  const adicional = dados.contato?.whatsappAdicional
  const numero = adicional?.numero?.trim()
  if (!numero) return null
  const href = linkWhatsappNumero(numero, dados.contato?.whatsapp?.mensagem)
  if (!href) return null
  return { href, exibicao: adicional?.exibicao?.trim() || adicional?.rotulo?.trim() || numero }
}
