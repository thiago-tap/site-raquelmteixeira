export type AreaSlug = 'familia-e-sucessoes' | 'transito' | 'tea-e-pcd' | 'consumidor'

export type AreaDef = {
  slug: AreaSlug
  rota: `/${AreaSlug}/`
  nome: string
  /** Nomes de pacote no painel que casam com esta área */
  aliases: string[]
  resumo: string
  headline: string
  apoio: string
  /** Parágrafo corrido, quando a área no site atual não é uma lista. */
  paragrafos?: string[]
  resolve: string[]
  etapas: Array<{ titulo: string; texto: string }>
  mensagemWhatsapp: string
  /** A Raquel pediu página própria só para família, trânsito e TEA. */
  temPagina: boolean
  ordem: number
}

const msg = (area: string) =>
  `Olá, Dra. Raquel! Vi no site a área de ${area} e gostaria de entender o próximo passo no meu caso.`

export const areas: AreaDef[] = [
  {
    slug: 'familia-e-sucessoes',
    rota: '/familia-e-sucessoes/',
    nome: 'Direito de Família e Sucessões',
    aliases: ['Família', 'Família e sucessões', 'Inventário', 'Sucessões', 'familia-e-sucessoes'],
    resumo: 'Ação de alimentos, divórcio, união estável e inventário, com documentos e etapas à vista.',
    headline: 'Alimentos, divórcio, união estável e inventário',
    apoio: 'Família e patrimônio no mesmo caso pedem organização de pessoas, papéis e prazos.',
    resolve: ['Ação de alimentos', 'Divórcio', 'União estável', 'Inventário'],
    etapas: [
      {
        titulo: 'O caso',
        texto: 'Você resume quem são as partes, se há acordo e o que precisa ser resolvido.',
      },
      {
        titulo: 'Via e documentos',
        texto: 'Avaliamos cartório ou judicial e a lista do que reunir.',
      },
      {
        titulo: 'Acompanhamento',
        texto: 'Andamento com atualização do que já foi feito e do que falta.',
      },
    ],
    mensagemWhatsapp: msg('Família e sucessões'),
    temPagina: true,
    ordem: 1,
  },
  {
    slug: 'transito',
    rota: '/transito/',
    nome: 'Direito de Trânsito',
    aliases: ['Trânsito', 'Direito de trânsito', 'Direito de Trânsito', 'transito'],
    resumo:
      'Defesas administrativas, CNH e outros pedidos de trânsito, com a defesa organizada desde o início.',
    headline: 'CNH, multas e pontos com o próximo passo definido',
    apoio:
      'Uma notificação de trânsito tem prazo. O trabalho começa por ler o auto e ver qual recurso ou pedido cabe.',
    resolve: [
      'Defesas administrativas de multas de trânsito',
      'Suspensão e/ou cassação de CNH',
      'Excesso de pontos na CNH',
      'Cancelamento de CNH provisória',
      'Lei Seca (bafômetro)',
      'Usucapião de veículos',
      'Renúncia de propriedade',
      'Dentre outros',
    ],
    etapas: [
      {
        titulo: 'O que chegou',
        texto: 'Você envia a notificação, o auto ou o processo e a data que recebeu.',
      },
      {
        titulo: 'Prazo e via',
        texto: 'Avaliamos defesa, recurso ou outro pedido, com a lista do que falta.',
      },
      {
        titulo: 'Acompanhamento',
        texto: 'Atualização do andamento no órgão de trânsito, sem caixa-preta.',
      },
    ],
    mensagemWhatsapp: msg('Direito de trânsito'),
    temPagina: true,
    ordem: 2,
  },
  {
    slug: 'tea-e-pcd',
    rota: '/tea-e-pcd/',
    nome: 'Direito das Pessoas com TEA e PCD',
    aliases: ['TEA e PCD', 'TEA', 'PCD', 'Direito das pessoas com TEA e PCD', 'tea-e-pcd'],
    resumo:
      'Saúde, educação e documentos de pessoas com TEA e deficiência, com o caminho explicado em cada etapa.',
    headline: 'Direitos de pessoas com TEA e PCD, com clareza',
    apoio:
      'Do diagnóstico aos benefícios, o pedido fica mais seguro quando alguém organiza o que a lei garante e quais documentos entram.',
    resolve: [
      'Saúde',
      'Educação',
      'Atendimento prioritário',
      'Passe livre',
      'Carteira de Identificação (CIPTEA)',
      'Vaga prioritária em estacionamentos',
      'Dentre outros',
    ],
    etapas: [
      {
        titulo: 'Conte o caso',
        texto: 'No WhatsApp você resume a situação da pessoa com TEA ou deficiência e o que precisa resolver.',
      },
      {
        titulo: 'Documentos e caminho',
        texto: 'Fica claro o pedido possível, os laudos e o órgão ou a via adequada.',
      },
      {
        titulo: 'Acompanhamento',
        texto: 'Você acompanha prazos e andamentos com comunicação direta.',
      },
    ],
    mensagemWhatsapp: msg('TEA e PCD'),
    temPagina: true,
    ordem: 3,
  },
  {
    slug: 'consumidor',
    rota: '/consumidor/',
    nome: 'Direito do Consumidor',
    aliases: ['Consumidor', 'Direito do consumidor', 'Direito do Consumidor', 'consumidor'],
    resumo: 'Danos morais em cobrança de cartão e empréstimo consignado não solicitado.',
    headline: 'Danos morais em cartão e consignado',
    apoio: 'Cobrança indevida de cartão ou consignado não solicitado pede leitura do que dá para pedir.',
    resolve: ['Danos morais (cartão e consignado)'],
    etapas: [
      {
        titulo: 'O que aconteceu',
        texto: 'Você conta a cobrança e envia o que já tem em mãos.',
      },
      {
        titulo: 'Análise',
        texto: 'Vemos o pedido possível, os documentos e se cabe acordo ou ação.',
      },
      {
        titulo: 'Condução',
        texto: 'Seguimos o plano combinado e avisamos cada avanço.',
      },
    ],
    mensagemWhatsapp: msg('Direito do consumidor'),
    temPagina: false,
    ordem: 4,
  },
]

export function areaPorSlug(slug: string): AreaDef | undefined {
  return areas.find((a) => a.slug === slug)
}

export function areaPorPacoteNome(nome: string): AreaDef | undefined {
  const n = nome.trim().toLowerCase()
  return areas.find(
    (a) =>
      a.slug === n ||
      a.nome.toLowerCase() === n ||
      a.aliases.some((alias) => alias.toLowerCase() === n),
  )
}
