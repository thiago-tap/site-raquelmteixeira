import { conteudoPadraoDasAreas, metaDescricoesDasAreas } from '../data/areas-conteudo.ts'
import { areas, type AreaDef, type AreaSlug } from './areas.ts'
import {
  conteudoDaArea,
  descricaoSeoDaArea,
  textoEstruturadoDaArea,
  type PerguntaDaArea,
} from './conteudo-area.ts'

/**
 * Pacote que vira área no site.
 * O id da vitrine é o slug do pacote (`montar` publica `id: p.slug`).
 */
export type PacoteDeArea = {
  id: string
  nome: string
  ordem?: number
  slug?: string
  chamada?: string
  frase?: string
  headline?: string
  resumo?: string
  descricao?: string
  descricaoSeo?: string
  metaDescricao?: string
  apoio?: string
  mensagemWhatsapp?: string
  itens?: readonly string[]
  etapas?: ReadonlyArray<{ titulo?: string; texto?: string }>
}

/** Nome da semente de fotografia que o dono mantém no painel. */
export const PACOTE_SEMENTE = 'Essencial'

const slugsConhecidos = new Set<string>(areas.map((area) => area.slug))

function texto(valor: unknown): string | undefined {
  if (typeof valor !== 'string') return undefined
  const limpo = valor.trim()
  return limpo || undefined
}

function slugConhecido(pacote: PacoteDeArea): AreaSlug | undefined {
  const bruto = (pacote.slug || pacote.id || '').trim().toLowerCase()
  if (!slugsConhecidos.has(bruto)) return undefined
  return bruto as AreaSlug
}

/**
 * Campo que só a área de atuação preenche.
 * `chamada`, `itens` e `cobertura` também existem no pacote de casamento,
 * então não servem para separar o Essencial.
 */
function temCampoDeArea(pacote: PacoteDeArea): boolean {
  if (texto(pacote.apoio) || texto(pacote.descricao) || texto(pacote.resumo)) return true
  return (pacote.etapas ?? []).some((etapa) => texto(etapa.titulo) && texto(etapa.texto))
}

function pacoteDeSemente(pacote: PacoteDeArea): boolean {
  return (pacote.nome || '').trim() === PACOTE_SEMENTE
}

/**
 * O Essencial (id `essencial`, ordem 0, serviço de casamento) fica no painel.
 * Só entra pacote cujo slug é uma das quatro rotas e que traz apoio, descrição ou etapas.
 */
function pacotePublicavel(pacote: PacoteDeArea): boolean {
  if (pacoteDeSemente(pacote)) return false
  if (!slugConhecido(pacote)) return false
  return temCampoDeArea(pacote)
}

function etapasDoPacote(pacote: PacoteDeArea): Array<{ titulo: string; texto: string }> {
  return (pacote.etapas ?? []).flatMap((etapa) => {
    const titulo = texto(etapa.titulo)
    const corpo = texto(etapa.texto)
    return titulo && corpo ? [{ titulo, texto: corpo }] : []
  })
}

function itensDoPacote(pacote: PacoteDeArea): string[] {
  return (pacote.itens ?? []).flatMap((item) => {
    const linha = texto(item)
    return linha ? [linha] : []
  })
}

/** Resumo curto que o painel publica hoje. Sem `###`, a página usa o texto autorizado. */
const RESUMO_CURTO_DO_PAINEL: Record<AreaSlug, string> = {
  consumidor: 'Consignado não contratado, cobrança indevida e negativação.',
  'familia-e-sucessoes': 'Pensão alimentícia, divórcio consensual, união estável e inventário.',
  transito: 'Multas, CNH, usucapião e renúncia à propriedade de veículos.',
  'tea-e-pcd': 'Saúde, educação inclusiva, CIPTEA, passe livre e vaga reservada.',
}

function descricaoCurtaConhecida(area: AreaDef, descricao: string | undefined): boolean {
  if (!descricao) return true
  return descricao === RESUMO_CURTO_DO_PAINEL[area.slug]
}

function conteudoPublicado(area: AreaDef, descricao: string | undefined) {
  if (textoEstruturadoDaArea(descricao)) return conteudoDaArea(descricao ?? '')
  if (!descricaoCurtaConhecida(area, descricao)) return undefined
  return conteudoDaArea(conteudoPadraoDasAreas[area.slug] ?? '')
}

/** FAQ da página: o do texto longo, ou o autorizado quando o painel manda só parágrafos. */
export function faqPublicado(area: AreaDef): PerguntaDaArea[] {
  if (area.conteudo?.faq.length) return area.conteudo.faq
  return conteudoDaArea(conteudoPadraoDasAreas[area.slug] ?? '')?.faq ?? []
}

function aplicarPacote(area: AreaDef, pacote: PacoteDeArea): AreaDef {
  const descricao = texto(pacote.descricao)
  const resumo = texto(pacote.resumo) || texto(pacote.apoio) || area.resumo
  const itens = itensDoPacote(pacote)
  const etapas = etapasDoPacote(pacote)
  const ordem =
    typeof pacote.ordem === 'number' && Number.isFinite(pacote.ordem) ? pacote.ordem : area.ordem
  const conteudo = conteudoPublicado(area, descricao)
  return {
    ...area,
    nome: texto(pacote.nome) || area.nome,
    resumo,
    headline: texto(pacote.chamada) || texto(pacote.headline) || texto(pacote.frase) || area.headline,
    apoio: resumo,
    resolve: itens.length ? itens : area.resolve,
    etapas: etapas.length ? etapas : area.etapas,
    mensagemWhatsapp: texto(pacote.mensagemWhatsapp) || area.mensagemWhatsapp,
    ordem,
    paragrafos: !conteudo && descricao ? [descricao] : undefined,
    conteudo,
    descricaoSeo:
      texto(pacote.descricaoSeo) ||
      texto(pacote.metaDescricao) ||
      metaDescricoesDasAreas[area.slug] ||
      (conteudo ? descricaoSeoDaArea(conteudo) : undefined),
  }
}

/**
 * Áreas das quatro páginas. Com pacote de área no painel, o texto vem de lá.
 * Sem nenhum pacote publicável, devolve `areas` (fallback). Slug ausente no painel
 * continua na página estática, para a URL atual não sumir.
 */
export function areasPublicadas(pacotes: readonly PacoteDeArea[] | undefined): AreaDef[] {
  const escolhidos = new Map<AreaSlug, PacoteDeArea>()
  for (const pacote of pacotes ?? []) {
    if (!pacotePublicavel(pacote)) continue
    const slug = slugConhecido(pacote)
    if (!slug) continue
    const atual = escolhidos.get(slug)
    const ordemNova = typeof pacote.ordem === 'number' ? pacote.ordem : Number.POSITIVE_INFINITY
    const ordemAtual = typeof atual?.ordem === 'number' ? atual.ordem : Number.POSITIVE_INFINITY
    if (!atual || ordemNova < ordemAtual) escolhidos.set(slug, pacote)
  }

  if (escolhidos.size === 0) {
    return areas.map((area) => aplicarPacote(area, { id: area.slug, nome: area.nome }))
  }

  return areas
    .map((area) => {
      const pacote = escolhidos.get(area.slug)
      return pacote ? aplicarPacote(area, pacote) : aplicarPacote(area, { id: area.slug, nome: area.nome })
    })
    .sort((a, b) => a.ordem - b.ordem || a.slug.localeCompare(b.slug))
}
