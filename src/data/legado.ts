/** Texto visível de raquelmteixeira.adv.br em 07/12/2026. Não resumir. */

export const mensagemWhatsapp =
  'Olá, Dra. Raquel! Vi o site e gostaria de conversar sobre o meu caso.'

export const whatsappExtra = {
  numero: '5561999668789',
  exibicao: '(61) 99966-8789',
}

export function linkWhatsappExtra(): string {
  return `https://wa.me/${whatsappExtra.numero}?text=${encodeURIComponent(mensagemWhatsapp)}`
}

export const hero = {
  titulo: 'Família, trânsito, TEA e PCD e Consumidor',
  paragrafos: [
    'Precisa de orientação e tem dúvidas sobre os seus direitos? Não fique mais na incerteza!',
    'Converse com quem acompanha o caso com clareza, do primeiro contato à conclusão.',
    'Nossa missão é encontrar a melhor solução jurídica para você.',
  ],
  ctaTitulo: 'Atendimento personalizado',
  ctaApoio: 'Entre em contato agora mesmo!',
  ctaBotao: 'Falar no WhatsApp',
}

export const selos = [
  { linha: 'Personalizado', forte: 'Atendimento próximo em cada etapa', icone: 'atendimento' as const },
  { linha: 'Humanizado', forte: 'Carteira limitada de clientes', icone: 'qualidade' as const },
  { linha: 'Estratégico', forte: 'Compromisso com cada caso', icone: 'referencia' as const },
]

export const quemSou = {
  titulo: 'Quem Sou',
  nome: 'Raquel Moreira Teixeira',
  paragrafos: [
    'Advogada inscrita na OAB/DF sob o nº 27.389, com atuação em Direito de Família e Sucessões, Direito de Trânsito e na defesa dos direitos das Pessoas com Transtorno do Espectro Autista (TEA) e das Pessoas com Deficiência (PCD). Sua atuação profissional é pautada pela ética, responsabilidade, excelência técnica e compromisso com a justiça, aliando conhecimento jurídico, visão estratégica e atendimento humanizado à busca de soluções personalizadas para a defesa dos direitos e interesses de seus clientes.',
    'Especialista em Direito do Trabalho, Direito Administrativo e Direito Administrativo Disciplinar.',
  ],
}

export const comoFunciona = {
  titulo: 'Como funciona nosso atendimento',
  intro:
    'Sabemos que cada caso é único. Sendo assim, fazemos um atendimento personalizado com o seguinte passo-a-passo:',
  passos: [
    {
      titulo: 'Análise do Caso',
      texto:
        'O primeiro contato é por WhatsApp, com reunião e análise de documentos. Cada caso começa com uma avaliação minuciosa para entender todos os aspectos relevantes.',
    },
    {
      titulo: 'Plano de Ação Personalizado',
      texto: 'Desenvolvemos um plano de ação jurídica sob medida, alinhado às suas necessidades específicas.',
    },
    {
      titulo: 'Processo Transparente',
      texto:
        'Você está no centro de cada decisão. Mantemos você informado e participativo durante todo o processo, proporcionando tranquilidade e clareza.',
    },
    { titulo: 'Resolução', texto: 'Nosso objetivo é alcançar a melhor solução possível, agindo com rapidez e eficácia.' },
    {
      titulo: 'Prestação de contas e resultados ao final de cada processo',
      texto:
        'No encerramento, você recebe o relato do que foi feito, o resultado alcançado e os documentos do seu caso.',
    },
  ],
}

export const diferenciais = [
  {
    titulo: 'Eficiência',
    texto:
      'É o pilar que determina a nossa forma de ser e de agir, garantindo uma prestação embasada em um forte conhecimento jurídico e na utilização de meios mais ágeis para o trabalho e para a comunicação com o cliente. Por esse motivo, priorizamos a utilização de meios digitais que permitam maior flexibilidade e agilidade à prestação dos serviços.',
  },
  {
    titulo: 'Atuação ética',
    texto:
      'É a condição basilar do nosso trabalho, a partir da qual determinamos nossas diretrizes técnicas e delineamos nosso comportamento perante os clientes. Respeito, compromisso e o máximo de responsabilidade destacam as nossas relações com o público e com os nossos profissionais.',
  },
  {
    titulo: 'Transparência',
    texto:
      'Permite que possamos celebrar uma relação amistosa com nossos clientes e, ao mesmo tempo, compreender suas necessidades e buscar a satisfação de suas questões jurídicas com clareza, compreensão e ética. A transparência, para nós, é a base da confiança, fundamental para a relação advogado-cliente.',
  },
]

export const avisoRodape =
  'As informações neste site são apenas para fins de informação geral. Nada neste site deve ser considerado um conselho jurídico para qualquer caso ou situação individual. Esta informação não se destina a criar, e o recebimento ou visualização não constitui, uma relação advogado-cliente.'

export const linkedin = {
  nome: 'Raquel Moreira Teixeira',
  url: 'https://www.linkedin.com/in/raquel-moreira-teixeira-69a9a353/',
}

/** Salão de mármore, Charlotte May / Pexels, licença livre. */
export const fotoHero = '/hero.jpg'
