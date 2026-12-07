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
    nome: 'TEA e PCD',
    aliases: ['TEA e PCD', 'TEA', 'PCD', 'Direito das pessoas com TEA e PCD', 'tea-e-pcd'],
    resumo:
      'Saúde, educação, benefícios e documentos de pessoas com TEA e deficiência, com o caminho explicado em cada etapa.',
    headline: 'Direitos de pessoas com TEA e PCD, com clareza',
    apoio:
      'Do diagnóstico aos benefícios, o pedido fica mais seguro quando alguém organiza o que a lei garante e quais documentos entram.',
    resolve: [
      'Saúde, educação e assistência social',
      'Isenção de impostos e descontos',
      'CIPTEA, passe livre e atendimento prioritário',
      'Vaga de estacionamento e outros direitos previstos em lei',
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
    nome: 'Direito de trânsito',
    aliases: ['Trânsito', 'Direito de trânsito', 'Direito de Trânsito', 'transito'],
    resumo:
      'Multas, pontos, suspensão ou cassação de CNH e outros pedidos de trânsito, com a defesa organizada desde o início.',
    headline: 'CNH, multas e pontos com o próximo passo definido',
    apoio:
      'Uma notificação de trânsito tem prazo. O trabalho começa por ler o auto e ver qual recurso ou pedido cabe.',
    resolve: [
      'Multas de trânsito',
      'Suspensão, cassação e excesso de pontos na CNH',
      'CNH provisória',
      'Lei Seca, usucapião de veículos e renúncia de propriedade',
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
    nome: 'LGPD',
    aliases: ['LGPD', 'Privacidade', 'Proteção de dados', 'lgpd'],
    resumo:
      'Adequação de empresas à Lei Geral de Proteção de Dados, do diagnóstico à implementação.',
    headline: 'Sua empresa adequada à LGPD, com um plano objetivo',
    apoio:
      'A Lei 13.709/2018 define como coletar, tratar e compartilhar dados pessoais. O projeto organiza o que a empresa já faz e o que precisa ajustar.',
    resolve: [
      'Diagnóstico do tratamento de dados',
      'Políticas, contratos e registros',
      'Implementação do plano de adequação',
      'Orientação em incidente e relacionamento com titulares',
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
    nome: 'Direito penal',
    aliases: ['Penal', 'Direito penal', 'Direito Penal', 'penal'],
    resumo:
      'Acompanhamento na fase policial, no processo e na execução penal, com parceria em direito penal.',
    headline: 'Defesa penal da delegacia à execução',
    apoio:
      'Cada fase pede uma conduta diferente. O atendimento cobre o inquérito, o processo e a execução, com comunicação direta.',
    resolve: [
      'Acompanhamento em delegacia e pedidos de liberdade',
      'Audiências, recursos e tribunal do júri',
      'Execução penal: progressão, livramento e outros pedidos',
      'Parceria com o Dr. Aaron Schwartz Martins dos Santos, OAB/DF 79.765',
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
    nome: 'Direito do consumidor',
    aliases: ['Consumidor', 'Direito do consumidor', 'Direito do Consumidor', 'consumidor'],
    resumo:
      'Plano de saúde, cobrança indevida, dívida e contrato bancário, com o pedido explicado antes de protocolar.',
    headline: 'Plano de saúde, cobrança e contrato com caminho claro',
    apoio:
      'Negativa de tratamento, desconto não autorizado ou dívida que não fecha pedem leitura do contrato e do que dá para pedir.',
    resolve: [
      'Planos de saúde: reajuste, negativa e cancelamento',
      'Cobrança indevida e dano moral',
      'Repactuação de dívidas',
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
    nome: 'Família e sucessões',
    aliases: ['Família', 'Família e sucessões', 'Inventário', 'Sucessões', 'familia-e-sucessoes'],
    resumo:
      'Inventário extrajudicial, divórcio extrajudicial e ação de alimentos, com documentos e etapas à vista.',
    headline: 'Inventário, divórcio e alimentos sem perder o fio',
    apoio:
      'Família e patrimônio no mesmo caso pedem organização de pessoas, papéis e prazos.',
    resolve: [
      'Inventário extrajudicial',
      'Divórcio extrajudicial',
      'Ação de alimentos',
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
