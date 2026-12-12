import { avisoRodape, linkedin, mensagemWhatsapp, selos, whatsappExtra } from '../data/legado'
import { origemCanonica } from './dominio'
import type { NomeIcone } from './icones'
import { digitosComPais, exibicaoDeNumero, telefoneE164 } from './telefone'
import { marcaDoSite, textoDoPainel, type Vitrine } from './vitrine'

const ICONES_SELO: NomeIcone[] = ['atendimento', 'qualidade', 'referencia']

export type SeloVisivel = { linha: string; forte?: string; icone: NomeIcone }
export type RedeVisivel = { rotulo: string; url: string }
export type WhatsappExtra = { exibicao: string; href: string }

function texto(valor: unknown): string | undefined {
  return textoDoPainel(valor)
}

/** https público. Recusa workers.dev, localhost e URL com usuário. */
export function urlPublicaHttps(bruta?: string): string | undefined {
  if (!bruta?.trim()) return undefined
  try {
    const url = new URL(bruta.trim())
    if (url.protocol !== 'https:') return undefined
    if (url.username || url.password) return undefined
    const host = url.hostname.toLowerCase()
    if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local')) return undefined
    if (host === 'workers.dev' || host.endsWith('.workers.dev')) return undefined
    return url.toString()
  } catch {
    return undefined
  }
}

function hostDe(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '').toLowerCase()
  } catch {
    return ''
  }
}

function hostLinkedin(host: string): boolean {
  return host === 'linkedin.com' || host.endsWith('.linkedin.com')
}

function hostInstagram(host: string): boolean {
  return host === 'instagram.com' || host === 'instagr.am'
}

export function registroVisivel(dados: Vitrine): string {
  return texto(dados.identidade?.registroProfissional) || 'OAB/DF 27.389'
}

export function selosVisiveis(dados: Vitrine): SeloVisivel[] {
  const doPainel = (dados.inicio?.selos ?? [])
    .map((selo) => ({
      linha: texto(selo.linha) || '',
      forte: texto(selo.destaque),
    }))
    .filter((selo) => selo.linha)
    .slice(0, 3)
    .map((selo, indice) => ({
      linha: selo.linha,
      forte: selo.forte,
      icone: ICONES_SELO[indice] ?? 'atendimento',
    }))
  if (doPainel.length) return doPainel
  return selos.map((selo) => ({ linha: selo.linha, forte: selo.forte, icone: selo.icone }))
}

function linkWhatsapp(numero: string | undefined, mensagem: string | undefined): string | null {
  const digitos = digitosComPais(numero)
  if (!digitos) return null
  const textoMensagem = texto(mensagem) || mensagemWhatsapp
  return `https://wa.me/${digitos}?text=${encodeURIComponent(textoMensagem)}`
}

export function whatsappAdicionalVisivel(dados: Vitrine): WhatsappExtra | null {
  const extra = dados.contato?.whatsappAdicional
  const hrefPainel = linkWhatsapp(extra?.numero, dados.contato?.whatsapp?.mensagem)
  if (hrefPainel) {
    const exibicao = texto(extra?.exibicao) || exibicaoDeNumero(extra?.numero)
    if (exibicao) return { href: hrefPainel, exibicao }
  }
  const href = linkWhatsapp(whatsappExtra.numero, dados.contato?.whatsapp?.mensagem)
  if (!href) return null
  return { href, exibicao: whatsappExtra.exibicao }
}

export function telefoneComercialVisivel(dados: Vitrine): { exibicao: string } | null {
  const comercial = dados.contato?.telefone
  if (!digitosComPais(comercial?.numero)) return null
  const exibicao = texto(comercial?.exibicao) || exibicaoDeNumero(comercial?.numero)
  return exibicao ? { exibicao } : null
}

function redesDoPainel(dados: Vitrine): RedeVisivel[] {
  const vistas = new Set<string>()
  const lista: RedeVisivel[] = []
  const acrescentar = (rotulo: string | undefined, urlBruta: string | undefined) => {
    const url = urlPublicaHttps(urlBruta)
    const nome = texto(rotulo)
    if (!url || !nome || vistas.has(url)) return
    vistas.add(url)
    lista.push({ rotulo: nome, url })
  }
  for (const rede of dados.contato?.redes ?? []) acrescentar(rede.rotulo, rede.url)
  acrescentar(dados.contato?.youtube?.rotulo || 'YouTube', dados.contato?.youtube?.url)
  return lista
}

export function linkedinVisivel(dados: Vitrine): RedeVisivel {
  const doPainel = redesDoPainel(dados).find((rede) => hostLinkedin(hostDe(rede.url)))
  if (doPainel) return doPainel
  return { rotulo: linkedin.nome, url: linkedin.url }
}

export function outrasRedes(dados: Vitrine): RedeVisivel[] {
  return redesDoPainel(dados).filter((rede) => {
    const host = hostDe(rede.url)
    return !hostInstagram(host) && !hostLinkedin(host)
  })
}

export function urlInstagram(bruta?: string): string | undefined {
  const url = urlPublicaHttps(bruta)
  if (!url) return undefined
  return hostInstagram(hostDe(url)) ? url : undefined
}

function usuarioInstagram(bruto: string | undefined): string {
  const usuario = bruto?.replace(/^@/, '').trim() || ''
  return /^[A-Za-z0-9._]{1,30}$/.test(usuario) ? usuario : ''
}

export function instagramDoSite(dados: Vitrine): { usuario: string; url: string } | undefined {
  const usuario = usuarioInstagram(dados.contato?.instagram?.usuario)
  const url =
    urlInstagram(dados.contato?.instagram?.url) ||
    (usuario ? urlInstagram(`https://www.instagram.com/${usuario}/`) : undefined)
  if (!url) return undefined
  let daUrl = ''
  try {
    daUrl = usuarioInstagram(new URL(url).pathname.split('/').filter(Boolean)[0])
  } catch {
    daUrl = ''
  }
  return { usuario: usuario || daUrl, url }
}

export function enderecoVisivel(dados: Vitrine): string | undefined {
  const endereco = dados.contato?.endereco
  const linha = texto(endereco?.linha)
  if (!linha) return undefined
  const cidade = texto(endereco?.cidade) || texto(dados.identidade?.cidade)
  const uf = texto(endereco?.uf) || texto(dados.identidade?.uf)
  const cidadeUf = [cidade, uf].filter(Boolean).join('/')
  return [linha, texto(endereco?.complemento), cidadeUf || undefined, texto(endereco?.cep)]
    .filter((parte): parte is string => Boolean(parte))
    .join(' · ')
}

export function avisoVisivel(dados: Vitrine): string {
  return texto(dados.rodape?.aviso) || avisoRodape
}

export function citacaoVisivel(dados: Vitrine): { texto: string; fonte: string } {
  const cita = texto(dados.rodape?.citacao) || 'A justiça, somente a justiça seguirás.'
  const semAspas = cita.replace(/^[“"«]\s*/, '').replace(/\s*[”"»]$/, '')
  return {
    texto: semAspas,
    fonte: texto(dados.rodape?.citacaoFonte) || 'Deuteronômio 16:20',
  }
}

export function fraseDoRodape(dados: Vitrine): string {
  return (
    texto(dados.identidade?.frase) || texto(dados.identidade?.lema) || texto(dados.inicio?.frase) || ''
  )
}

function identificador(registro: string): { '@type': 'PropertyValue'; name: string; value: string } {
  const partes = registro.match(/^(OAB\/[A-Za-z]{2})\s+(.+)$/)
  if (partes?.[1] && partes[2]) {
    return { '@type': 'PropertyValue', name: partes[1].toUpperCase(), value: partes[2] }
  }
  return { '@type': 'PropertyValue', name: 'Registro profissional', value: registro }
}

export function sameAsDoSite(dados: Vitrine): string[] {
  const urls: string[] = []
  const instagram = instagramDoSite(dados)?.url
  if (instagram) urls.push(instagram)
  for (const rede of redesDoPainel(dados)) urls.push(rede.url)
  if (!urls.some((url) => hostLinkedin(hostDe(url)))) {
    const reserva = urlPublicaHttps(linkedin.url)
    if (reserva) urls.push(reserva)
  }
  return [...new Set(urls)]
}

export function esquemaDoEscritorio(
  dados: Vitrine,
  opcoes: { descricao: string; assuntos: string[] },
): Record<string, unknown> {
  const origem = origemCanonica(dados.tenant?.url)
  const marca = marcaDoSite(dados)
  const telefone =
    telefoneE164(dados.contato?.telefone?.numero) || telefoneE164(dados.contato?.whatsapp?.numero)
  const endereco = dados.contato?.endereco
  const cidade = texto(endereco?.cidade) || texto(dados.identidade?.cidade) || 'Brasília'
  const uf = texto(endereco?.uf) || texto(dados.identidade?.uf) || 'DF'
  const rua = [texto(endereco?.linha), texto(endereco?.complemento)].filter(Boolean).join(', ')
  const email = texto(dados.contato?.email)
  return {
    '@type': ['LegalService', 'Attorney'],
    name: marca,
    url: `${origem}/`,
    image: `${origem}/marca.png`,
    ...(telefone ? { telephone: telefone } : {}),
    ...(email ? { email } : {}),
    address: {
      '@type': 'PostalAddress',
      ...(rua ? { streetAddress: rua } : {}),
      addressLocality: cidade,
      addressRegion: uf,
      ...(texto(endereco?.cep) ? { postalCode: texto(endereco?.cep) } : {}),
      addressCountry: 'BR',
    },
    areaServed: 'BR',
    availableLanguage: 'pt-BR',
    description: opcoes.descricao,
    identifier: identificador(registroVisivel(dados)),
    sameAs: sameAsDoSite(dados),
    knowsAbout: opcoes.assuntos,
  }
}
