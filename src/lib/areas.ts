import type { ConteudoDaArea } from './conteudo-area'

export type AreaSlug = 'familia-e-sucessoes' | 'transito' | 'tea-e-pcd' | 'consumidor'

export type AreaDef = {
  slug: AreaSlug
  rota: `/${AreaSlug}/`
  nome: string
  resumo: string
  headline: string
  apoio: string
  /** Parágrafo corrido, quando a área no site atual não é uma lista. */
  paragrafos?: string[]
  resolve: string[]
  etapas: Array<{ titulo: string; texto: string }>
  mensagemWhatsapp: string
  /** Página própria. A lista de assuntos fica nessa página, não no card da home. */
  temPagina: boolean
  ordem: number
  /** Texto longo da página, vindo do painel ou do texto autorizado. */
  conteudo?: ConteudoDaArea
  descricaoSeo?: string
}

const msg = (area: string) =>
  `Olá, Dra. Raquel! Vi no site a área de ${area} e gostaria de entender o próximo passo no meu caso.`

export const areas: AreaDef[] = [
  {
    slug: 'familia-e-sucessoes',
    rota: '/familia-e-sucessoes/',
    nome: 'Direito de Família e Sucessões',
    resumo: 'Pensão alimentícia, divórcio consensual, união estável e inventário.',
    headline: 'Pensão, divórcio, união estável e inventário',
    apoio: 'Fixação, revisão e exoneração de alimentos, divórcio consensual, união estável e inventário.',
    resolve: [
      'Pensão alimentícia (fixação, revisão e exoneração)',
      'Divórcio consensual',
      'Reconhecimento e dissolução de união estável',
      'Inventário judicial e extrajudicial',
    ],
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
    resumo: 'Multas, CNH, usucapião e renúncia à propriedade de veículos.',
    headline: 'Multas, CNH e propriedade de veículos',
    apoio: 'Defesa de multa, suspensão ou cassação da CNH, usucapião e renúncia de veículos.',
    resolve: [
      'Defesas e recursos administrativos contra multas de trânsito',
      'Suspensão do direito de dirigir',
      'Cassação da Carteira Nacional de Habilitação (CNH)',
      'Excesso de pontos na CNH',
      'Usucapião de veículos',
      'Renúncia à propriedade de veículos',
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
    resumo: 'Saúde, educação inclusiva, CIPTEA, passe livre e vaga reservada.',
    headline: 'Saúde, educação e documentos de pessoas com TEA e PCD',
    apoio: 'Tratamentos, plano de saúde, escola, CIPTEA, passe livre e vaga reservada.',
    resolve: [
      'Direito à saúde e ao acesso a tratamentos e terapias',
      'Negativas de cobertura pelos planos de saúde',
      'Direito à educação inclusiva',
      'Acompanhamento e suporte especializado no ambiente escolar',
      'Atendimento prioritário',
      'Passe livre',
      'Carteira de Identificação da Pessoa com Transtorno do Espectro Autista (CIPTEA)',
      'Credencial para utilização de vagas reservadas em estacionamentos',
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
    resumo: 'Consignado não contratado, cobrança indevida e negativação.',
    headline: 'Consignado, cobrança indevida e negativação',
    apoio: 'Empréstimo não contratado, cobrança indevida, negativação e restituição de valores.',
    resolve: [
      'Empréstimos consignados não contratados',
      'Cobranças indevidas',
      'Negativação indevida',
      'Restituição de valores cobrados indevidamente',
      'Indenização por danos materiais e morais',
    ],
    etapas: [
      {
        titulo: 'O que aconteceu',
        texto: 'Você conta a cobrança, o empréstimo ou a negativação e envia o que já tem em mãos.',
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
    temPagina: true,
    ordem: 4,
  },
]
