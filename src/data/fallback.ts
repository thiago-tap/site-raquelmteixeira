import type { Vitrine } from '../lib/vitrine'

/** Conteúdo do site legado, até o painel estar preenchido. */
export const fallback: Vitrine = {
  tenant: { slug: 'raquelmteixeira', nome: 'Raquel Moreira Teixeira' },
  identidade: {
    nome: 'Raquel Moreira Teixeira',
    nomeDoSite: 'Raquel Moreira Teixeira',
    primeiroNome: 'Raquel',
    fotografo: 'Raquel Moreira Teixeira',
    especialidade: 'Advogada · OAB/DF 27.389',
    frase:
      'Advocacia em Brasília para pessoas com TEA e PCD, trânsito, proteção de dados, penal, consumidor e família — com acompanhamento claro em cada etapa.',
    lema: 'Atendimento personalizado, carteira limitada e comunicação direta.',
    cidade: 'Brasília',
    uf: 'DF',
    descricao:
      'Raquel Moreira Teixeira, OAB/DF 27.389: advocacia em TEA e PCD, trânsito, LGPD, penal, consumidor e família. Fale no WhatsApp.',
    tituloSeo: 'Raquel Moreira Teixeira | Advogada em Brasília',
  },
  analytics: { gaId: '', gtmId: 'GTM-WN3MJJZC' },
  inicio: {
    especialidade: 'Advogada em Brasília · OAB/DF 27.389',
    frase:
      'TEA e PCD, trânsito, proteção de dados, penal, consumidor ou família — converse e saiba o próximo passo do seu caso.',
  },
  sobre: {
    titulo: 'Quem sou',
    subtitulo: 'Raquel Moreira Teixeira',
    resumo:
      'Sou Raquel Moreira Teixeira, inscrita na OAB/DF sob o nº 27.389. Atuo em direitos de pessoas com TEA e PCD, trânsito, LGPD, penal, consumidor e família, com análise cuidadosa de cada caso.',
    apresentacao:
      'Sou Raquel Moreira Teixeira, advogada inscrita na OAB/DF sob o nº 27.389. O atendimento começa pela escuta do caso e segue com um plano claro: documentos, prazos e o que acontece em cada etapa.\n\nAtuo em direitos de pessoas com TEA e deficiência, direito de trânsito, consultoria em proteção de dados (LGPD), direito penal, direito do consumidor e família e sucessões. A premissa é o amparo da lei e a comunicação direta com quem me procura.',
    estilo: 'Atendimento personalizado, carteira limitada e meios digitais.',
  },
  diferenciais: [
    {
      id: 'personalizado',
      titulo: 'Atendimento personalizado',
      texto: 'Cada caso começa com uma análise própria, sem resposta pronta.',
      ordem: 1,
    },
    {
      id: 'carteira',
      titulo: 'Carteira limitada',
      texto: 'Menos clientes ao mesmo tempo, para acompanhar o processo de perto.',
      ordem: 2,
    },
    {
      id: 'etica',
      titulo: 'Atuação ética',
      texto: 'Respeito, compromisso e responsabilidade na relação com o cliente.',
      ordem: 3,
    },
    {
      id: 'transparencia',
      titulo: 'Transparência',
      texto: 'Você fica informado e participa das decisões ao longo do caso.',
      ordem: 4,
    },
  ],
  comoFunciona: [
    {
      id: 'analise',
      titulo: 'Análise do caso',
      texto: 'Avaliação do que você conta e dos documentos, para entender o que está em jogo.',
      detalhe: 'Escuta',
      ordem: 1,
    },
    {
      id: 'plano',
      titulo: 'Plano de ação',
      texto: 'Um caminho jurídico alinhado ao seu caso, com etapas e papéis à vista.',
      detalhe: 'Plano',
      ordem: 2,
    },
    {
      id: 'andamento',
      titulo: 'Processo transparente',
      texto: 'Você acompanha as decisões e os andamentos, com comunicação direta.',
      detalhe: 'Contato',
      ordem: 3,
    },
    {
      id: 'prestacao',
      titulo: 'Prestação de contas',
      texto: 'Ao final de cada etapa, o que foi feito e o que ainda falta ficam registrados com você.',
      detalhe: 'Clareza',
      ordem: 4,
    },
  ],
  faq: [
    {
      id: 'onde',
      pergunta: 'O atendimento é em Brasília?',
      resposta:
        'A inscrição é na OAB/DF e o contato é por WhatsApp. No primeiro contato alinhamos se o caso segue à distância, presencial ou os dois.',
      ordem: 1,
    },
    {
      id: 'tea',
      pergunta: 'Quais direitos de TEA e PCD você acompanha?',
      resposta:
        'Pedidos ligados a saúde, educação, assistência, isenções, CIPTEA, passe livre, atendimento prioritário e outros direitos previstos em lei. O caso concreto define o pedido.',
      ordem: 2,
    },
    {
      id: 'transito',
      pergunta: 'Dá tempo de recorrer de uma multa ou de uma suspensão de CNH?',
      resposta:
        'Depende da data em que você foi notificado. Envie o documento no WhatsApp para vermos o prazo e a via cabível.',
      ordem: 3,
    },
    {
      id: 'lgpd',
      pergunta: 'A consultoria em LGPD serve para qual empresa?',
      resposta:
        'Para empresas que tratam dados pessoais e precisam se adequar à Lei 13.709/2018. No contato entendemos o porte e o que já existe de política e contrato.',
      ordem: 4,
    },
    {
      id: 'honorarios',
      pergunta: 'Como funcionam os honorários?',
      resposta:
        'Cada caso é analisado individualmente. No WhatsApp conversamos sobre o escopo e a forma de contratação. O site não cobra e não fecha contrato.',
      ordem: 5,
    },
  ],
  pacotes: [
    {
      id: 'tea-e-pcd',
      nome: 'TEA e PCD',
      ordem: 1,
      preco: 0,
      sobConsulta: true,
      cobertura: 'Saúde, educação e benefícios',
      chamada: 'Direitos de pessoas com TEA e deficiência',
      mensagemWhatsapp:
        'Olá, Dra. Raquel! Vi no site a área de TEA e PCD e gostaria de entender o próximo passo no meu caso.',
      itens: ['Saúde, educação e assistência', 'Isenções e CIPTEA', 'Prioridade, passe livre e vaga'],
      destaque: true,
      selo: 'TEA e PCD',
    },
    {
      id: 'transito',
      nome: 'Direito de trânsito',
      ordem: 2,
      preco: 0,
      sobConsulta: true,
      cobertura: 'Multas e CNH',
      chamada: 'Defesa e recursos de trânsito',
      mensagemWhatsapp:
        'Olá, Dra. Raquel! Vi no site a área de Direito de trânsito e gostaria de entender o próximo passo no meu caso.',
      itens: ['Multas', 'Suspensão e cassação', 'Pontos e CNH provisória'],
      destaque: false,
      selo: 'Trânsito',
    },
    {
      id: 'lgpd',
      nome: 'LGPD',
      ordem: 3,
      preco: 0,
      sobConsulta: true,
      cobertura: 'Empresas',
      chamada: 'Adequação à Lei 13.709/2018',
      mensagemWhatsapp:
        'Olá, Dra. Raquel! Vi no site a área de LGPD e gostaria de entender o próximo passo no meu caso.',
      itens: ['Diagnóstico', 'Políticas e contratos', 'Implementação'],
      destaque: false,
      selo: 'Dados',
    },
    {
      id: 'penal',
      nome: 'Direito penal',
      ordem: 4,
      preco: 0,
      sobConsulta: true,
      cobertura: 'Polícia, processo e execução',
      chamada: 'Acompanhamento penal em cada fase',
      mensagemWhatsapp:
        'Olá, Dra. Raquel! Vi no site a área de Direito penal e gostaria de entender o próximo passo no meu caso.',
      itens: ['Delegacia', 'Processo e recursos', 'Execução penal'],
      destaque: false,
      selo: 'Penal',
    },
    {
      id: 'consumidor',
      nome: 'Direito do consumidor',
      ordem: 5,
      preco: 0,
      sobConsulta: true,
      cobertura: 'Saúde, banco e cobrança',
      chamada: 'Plano de saúde, dívida e contrato',
      mensagemWhatsapp:
        'Olá, Dra. Raquel! Vi no site a área de Direito do consumidor e gostaria de entender o próximo passo no meu caso.',
      itens: ['Plano de saúde', 'Cobrança indevida', 'Contrato bancário'],
      destaque: false,
      selo: 'Consumidor',
    },
    {
      id: 'familia-e-sucessoes',
      nome: 'Família e sucessões',
      ordem: 6,
      preco: 0,
      sobConsulta: true,
      cobertura: 'Cartório e alimentos',
      chamada: 'Inventário, divórcio e alimentos',
      mensagemWhatsapp:
        'Olá, Dra. Raquel! Vi no site a área de Família e sucessões e gostaria de entender o próximo passo no meu caso.',
      itens: ['Inventário extrajudicial', 'Divórcio extrajudicial', 'Ação de alimentos'],
      destaque: false,
      selo: 'Família',
    },
  ],
  depoimentos: [],
  contato: {
    whatsapp: {
      numero: '5561993695984',
      mensagem: 'Olá, Dra. Raquel! Vi o site e gostaria de conversar sobre o meu caso.',
      exibicao: '(61) 99369-5984',
    },
    instagram: {
      usuario: 'raquelmteixeira_adv',
      url: 'https://www.instagram.com/raquelmteixeira_adv/',
    },
    email: 'contato@raquelmteixeira.adv.br',
  },
}
