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
      'Advocacia online em família e sucessões, trânsito, direitos de pessoas com TEA e PCD, e consumidor.',
    lema: 'Personalizado. Humanizado. Estratégico.',
    cidade: 'Brasília',
    uf: 'DF',
    descricao:
      'Advogada em Brasília, OAB/DF 27.389. Família e sucessões, trânsito, direitos de pessoas com TEA e PCD, e consumidor. Atendimento somente online.',
    tituloSeo: 'Raquel Moreira Teixeira | Advogada OAB/DF',
    registroProfissional: 'OAB/DF 27.389',
  },
  analytics: { gaId: 'G-J11DSX7DFB', gtmId: '' },
  inicio: {
    especialidade: 'Advogada em Brasília · OAB/DF 27.389',
    frase: 'Família, trânsito, TEA e PCD e consumidor. Atendimento somente online.',
  },
  sobre: {
    titulo: 'Quem sou',
    subtitulo: 'Raquel Moreira Teixeira',
    resumo:
      'Advogada inscrita na OAB/DF sob o nº 27.389, com atuação em família e sucessões, trânsito e direitos de pessoas com TEA e PCD.',
    apresentacao:
      'Advogada inscrita na OAB/DF sob o nº 27.389, com atuação em Direito de Família e Sucessões, Direito de Trânsito e na defesa dos direitos das Pessoas com Transtorno do Espectro Autista (TEA) e das Pessoas com Deficiência (PCD). Especialista em Direito do Trabalho, Direito Administrativo e Direito Administrativo Disciplinar.',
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
      pergunta: 'O atendimento é presencial?',
      resposta:
        'Não. O atendimento é somente online, pelo WhatsApp. A inscrição na OAB é do Distrito Federal.',
      ordem: 1,
    },
    {
      id: 'tea',
      pergunta: 'Quais direitos de TEA e PCD você acompanha?',
      resposta:
        'Saúde e tratamentos, negativas de plano de saúde, educação inclusiva, atendimento prioritário, passe livre, CIPTEA e credencial de vaga reservada.',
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
      id: 'familia',
      pergunta: 'Quais assuntos de família você acompanha?',
      resposta:
        'Pensão alimentícia (fixação, revisão e exoneração), divórcio consensual, reconhecimento e dissolução de união estável, e inventário judicial e extrajudicial.',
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
      id: 'familia-e-sucessoes',
      nome: 'Família e sucessões',
      ordem: 1,
      preco: 0,
      sobConsulta: true,
      cobertura: 'Alimentos, divórcio e inventário',
      chamada: 'Família e sucessões',
      mensagemWhatsapp:
        'Olá, Dra. Raquel! Vi no site a área de Família e sucessões e gostaria de entender o próximo passo no meu caso.',
      itens: [
        'Pensão alimentícia (fixação, revisão e exoneração)',
        'Divórcio consensual',
        'Reconhecimento e dissolução de união estável',
        'Inventário judicial e extrajudicial',
      ],
      destaque: true,
      selo: 'Família',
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
      itens: [
        'Defesas e recursos administrativos contra multas de trânsito',
        'Suspensão do direito de dirigir',
        'Cassação da Carteira Nacional de Habilitação (CNH)',
        'Excesso de pontos na CNH',
        'Usucapião de veículos',
        'Renúncia à propriedade de veículos',
      ],
      destaque: false,
      selo: 'Trânsito',
    },
    {
      id: 'tea-e-pcd',
      nome: 'TEA e PCD',
      ordem: 3,
      preco: 0,
      sobConsulta: true,
      cobertura: 'Saúde, educação e documentos',
      chamada: 'Direitos de pessoas com TEA e deficiência',
      mensagemWhatsapp:
        'Olá, Dra. Raquel! Vi no site a área de TEA e PCD e gostaria de entender o próximo passo no meu caso.',
      itens: [
        'Direito à saúde e ao acesso a tratamentos e terapias',
        'Negativas de cobertura pelos planos de saúde',
        'Direito à educação inclusiva',
        'Acompanhamento e suporte especializado no ambiente escolar',
        'Atendimento prioritário',
        'Passe livre',
        'Carteira de Identificação da Pessoa com Transtorno do Espectro Autista (CIPTEA)',
        'Credencial para utilização de vagas reservadas em estacionamentos',
      ],
      destaque: false,
      selo: 'TEA e PCD',
    },
    {
      id: 'consumidor',
      nome: 'Direito do consumidor',
      ordem: 4,
      preco: 0,
      sobConsulta: true,
      cobertura: 'Consignado, cobrança e negativação',
      chamada: 'Direito do consumidor',
      mensagemWhatsapp:
        'Olá, Dra. Raquel! Vi no site a área de Direito do consumidor e gostaria de entender o próximo passo no meu caso.',
      itens: [
        'Empréstimos consignados não contratados',
        'Cobranças indevidas',
        'Negativação indevida',
        'Restituição de valores cobrados indevidamente',
        'Indenização por danos materiais e morais',
      ],
      destaque: false,
      selo: 'Consumidor',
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
