export type AreaSlug =
  | 'tea-e-pcd'
  | 'transito'
  | 'lgpd'
  | 'penal'
  | 'consumidor'
  | 'familia-e-sucessoes'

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
}

const msg = (area: string) =>
  `Olá, Dra. Raquel! Vi no site a área de ${area} e gostaria de entender o próximo passo no meu caso.`

export const areas: AreaDef[] = [
  {
    slug: 'tea-e-pcd',
    rota: '/tea-e-pcd/',
    nome: 'Direito das Pessoas com TEA e PCD',
    aliases: ['TEA e PCD', 'TEA', 'PCD', 'Direito das pessoas com TEA e PCD', 'tea-e-pcd'],
    resumo:
      'Saúde, educação, benefícios e documentos de pessoas com TEA e deficiência, com o caminho explicado em cada etapa.',
    headline: 'Direitos de pessoas com TEA e PCD, com clareza',
    apoio:
      'Do diagnóstico aos benefícios, o pedido fica mais seguro quando alguém organiza o que a lei garante e quais documentos entram.',
    resolve: [
      'Saúde',
      'Educação',
      'Assistência Social',
      'Isenção de Impostos',
      'Atendimento prioritário',
      'Passe livre',
      'Descontos em contas de luz',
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
  },
  {
    slug: 'transito',
    rota: '/transito/',
    nome: 'Direito de Trânsito',
    aliases: ['Trânsito', 'Direito de trânsito', 'Direito de Trânsito', 'transito'],
    resumo:
      'Multas, pontos, suspensão ou cassação de CNH e outros pedidos de trânsito, com a defesa organizada desde o início.',
    headline: 'CNH, multas e pontos com o próximo passo definido',
    apoio:
      'Uma notificação de trânsito tem prazo. O trabalho começa por ler o auto e ver qual recurso ou pedido cabe.',
    resolve: [
      'Multas de trânsito',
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
  },
  {
    slug: 'lgpd',
    rota: '/lgpd/',
    nome: 'Consultoria em Privacidade e Proteção de Dados (LGPD)',
    aliases: ['LGPD', 'Privacidade', 'Proteção de dados', 'lgpd'],
    resumo:
      'Adequação de empresas à Lei Geral de Proteção de Dados, do diagnóstico à implementação.',
    headline: 'Sua empresa adequada à LGPD, com um plano objetivo',
    apoio:
      'A Lei 13.709/2018 define como coletar, tratar e compartilhar dados pessoais. O projeto organiza o que a empresa já faz e o que precisa ajustar.',
    paragrafos: [
      'A Lei nº 13.709/2018 (Lei Geral de Proteção de Dados – LGPD) define as diretrizes para coleta, tratamento e compartilhamento de dados pessoais, e impõe multas a quem não cumpre os requisitos estabelecidos.',
      'A sua empresa está adequada à LGPD?',
      'Desenvolvemos projetos de adequação de empresa à LGPD e atuamos na sua implementação.',
    ],
    resolve: [
      'A Lei nº 13.709/2018 (Lei Geral de Proteção de Dados – LGPD) define as diretrizes para coleta, tratamento e compartilhamento de dados pessoais, e impõe multas a quem não cumpre os requisitos estabelecidos.',
      'A sua empresa está adequada à LGPD?',
      'Desenvolvemos projetos de adequação de empresa à LGPD e atuamos na sua implementação.',
    ],
    etapas: [
      {
        titulo: 'Entrevista',
        texto: 'Entendemos o porte da empresa, os dados que circulam e o que já está escrito.',
      },
      {
        titulo: 'Plano',
        texto: 'Lista do que ajustar: bases legais, documentos, fornecedores e rotina interna.',
      },
      {
        titulo: 'Implementação',
        texto: 'Acompanhamento da implantação, no ritmo combinado com a equipe.',
      },
    ],
    mensagemWhatsapp: msg('LGPD'),
  },
  {
    slug: 'penal',
    rota: '/penal/',
    nome: 'Direito Penal',
    aliases: ['Penal', 'Direito penal', 'Direito Penal', 'penal'],
    resumo:
      'Acompanhamento na fase policial, no processo e na execução penal, com parceria em direito penal.',
    headline: 'Defesa penal da delegacia à execução',
    apoio:
      'Cada fase pede uma conduta diferente. O atendimento cobre o inquérito, o processo e a execução, com comunicação direta.',
    resolve: [
      'Fase Policial: acompanhamento em delegacias e pedidos de liberdade',
      'Fase Judicial: audiências, recursos e tribunal do júri',
      'Execução Penal: livramento condicional, progressão de regime, dentre outros',
    ],
    etapas: [
      {
        titulo: 'Urgência',
        texto: 'No primeiro contato alinhamos se há flagrante, audiência marcada ou prazo curto.',
      },
      {
        titulo: 'Estratégia',
        texto: 'O plano de atuação fica claro: quem conduz, quais peças e o que a família acompanha.',
      },
      {
        titulo: 'Andamento',
        texto: 'Atualização das fases do processo, sem promessa de resultado.',
      },
    ],
    mensagemWhatsapp: msg('Direito penal'),
  },
  {
    slug: 'consumidor',
    rota: '/consumidor/',
    nome: 'Direito do Consumidor',
    aliases: ['Consumidor', 'Direito do consumidor', 'Direito do Consumidor', 'consumidor'],
    resumo:
      'Plano de saúde, cobrança indevida, dívida e contrato bancário, com o pedido explicado antes de protocolar.',
    headline: 'Plano de saúde, cobrança e contrato com caminho claro',
    apoio:
      'Negativa de tratamento, desconto não autorizado ou dívida que não fecha pedem leitura do contrato e do que dá para pedir.',
    resolve: [
      'Planos de Saúde: reajustes abusivos; negativas de tratamentos, cirurgias, internação e medicamentos; cancelamento ou suspensão indevida',
      'Indenização por danos morais: cobranças indevidas de cartão de crédito e empréstimo consignado não solicitado',
      'Repactuação de dívidas: empréstimo consignado e compras a prazo',
      'Revisão de contrato bancário',
    ],
    etapas: [
      {
        titulo: 'O que aconteceu',
        texto: 'Você conta a negativa, a cobrança ou o contrato e envia o que já tem em mãos.',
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
  },
  {
    slug: 'familia-e-sucessoes',
    rota: '/familia-e-sucessoes/',
    nome: 'Direito de Família e Sucessões',
    aliases: ['Família', 'Família e sucessões', 'Inventário', 'Sucessões', 'familia-e-sucessoes'],
    resumo:
      'Inventário extrajudicial, divórcio extrajudicial e ação de alimentos, com documentos e etapas à vista.',
    headline: 'Inventário, divórcio e alimentos sem perder o fio',
    apoio:
      'Família e patrimônio no mesmo caso pedem organização de pessoas, papéis e prazos.',
    resolve: ['Inventário Extrajudicial', 'Divórcio Extrajudicial', 'Ação de Alimentos'],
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
