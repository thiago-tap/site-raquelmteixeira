export type Artigo = {
  id: string
  titulo: string
  dataIso: string
  data: string
  autor: string
  capa: string
  capaAlt: string
  corpo: string
}

/** Artigo que a Raquel pediu para manter. LGPD e os textos do Dr. Aaron saem nesta leva. */
export const artigos: Artigo[] = [
  {
    "id": "transtorno-do-espectro-autista-tea",
    "titulo": "Transtorno do Espectro Autista (TEA) – Leis e Direitos",
    "dataIso": "2024-06-20",
    "data": "20/06/2024",
    "autor": "Raquel Moreira Teixeira",
    "capa": "https://raquelmteixeira.adv.br/wp-content/uploads/2024/06/TEA4.png",
    "capaAlt": "Coração feito de peças de quebra-cabeça",
    "corpo": "LEIS:\n\nA Lei nº 12.764/2012, conhecida como Lei Berenice Piana, criou a Política Nacional de Proteção dos Direitos das Pessoas com Transtorno do Espectro Autista que determina o direito dos autistas a um diagnóstico precoce, tratamentos, terapias e medicamentos pelo Sistema Único de Saúde – SUS; o acesso à educação e à proteção social; ao trabalho e serviços que propiciem a igualdade de oportunidades. Nos termos desta Lei, a pessoa com TEA é considerada pessoa com deficiência para todos os efeitos legais.\n\nIsso é importante porque permitiu abrigar as pessoas com TEA nas leis específicas de pessoas com deficiência, como o Estatuto da Pessoa com Deficiência (Lei nº 13.146/15) e demais normas internacionais assinadas pelo Brasil, como a Convenção das Nações Unidas sobre os Diretos das Pessoas com Deficiência (6.949/2000), por exemplo.\n\nEm 8 de janeiro de 2020 foi sancionada a Lei nº 13.977, conhecida como Lei Romeo Mion, que criou a Carteira de Identificação da Pessoa com Transtorno do Espectro Autista – CIPTEA. A referida Lei foi editada em resposta à impossibilidade de se identificar o autismo visualmente, o que, com frequência, gera obstáculos ao acesso à atendimentos prioritários e à serviços aos quais os autistas têm direito, como estacionar em uma vaga para pessoas com deficiência, por exemplo.\n\nÉ relevante assinalar, ainda, que as pessoas com TEA têm os mesmos direitos garantidos a todos os cidadãos do país pela Constituição Federal de 1988 e outras leis nacionais. Dessa forma, crianças e adolescentes autistas possuem todos os direitos previstos no Estatuto da Criança e do Adolescente (Lei nº 8.069/1990), e os maiores de 60 (sessenta) anos estão protegidos pelo Estatuto do Idoso (Lei nº 10.741/2003).\n\nAlém destas políticas públicas mais abrangentes, vale destacar algumas legislações que regulam questões mais específicas do cotidiano:\n\n- Lei nº 13.370/2016: Reduz a jornada de trabalho de servidores públicos com filhos autistas. A autorização tira a necessidade de compensação ou redução de vencimentos para os funcionários públicos federais que são pais de pessoas com TEA.\n\n- Lei nº 8.899/1994: Garante a gratuidade no transporte interestadual à pessoa autista que comprove renda de até dois salários mínimos. A solicitação é feita através do Centro de Referência de Assistência Social (CRAS).\n\n- Lei nº 8.742/1993: A Lei Orgânica da Assistência Social (LOAS), que oferece o Benefício da Prestação Continuada (BPC). Para ter direito a um salário mínimo por mês, o TEA deve ser permanente e a renda mensal per capita da família deve ser inferior a ¼ (um quarto) do salário mínimo. Para requerer o BPC, é necessário fazer a inscrição no Cadastro Único para Programas Sociais do Governo Federal (CadÚnico) e o agendamento da perícia no site do INSS.\n\n- Lei nº 7.611/2011: Dispõe sobre a educação especial e o atendimento educacional especializado.\n\n- Lei nº 7.853/ 1989: Estipula o apoio às pessoas portadoras de deficiência, sua integração social, institui a tutela jurisdicional de interesses coletivos ou difusos dessas pessoas, disciplina a atuação do Ministério Público e define crimes.\n\n- Lei nº 10.098/2000: Estabelece normas gerais e critérios básicos para a promoção da acessibilidade das pessoas portadoras de deficiência ou com mobilidade reduzida.\n\n- Lei nº 10.048/2000: Dá prioridade de atendimento às pessoas com deficiência e outros casos.\n\n- Lei nº 14.624/2023: A Lei Cordão de Girassol identifica pessoas com deficiências ocultas através do uso de um cordão de fita com desenhos de girassóis. Pode ser utilizado por autistas, mas é importante ressaltar que mesmo utilizando o cordão é necessário utilizar documento que comprove a deficiência, caso seja solicitado.\n\nDIREITOS:\n\nAlém dos direitos à educação, saúde e assistência social, as pessoas com TEA e PCD têm inúmeros direitos fundamentais garantidos por lei que nem sempre são concedidos ou cobrados.\n\nAcesse a Cartilha do Autista compilada pela Secretaria da Pessoa com Deficiência do Governo do Distrito Federal no Link: https://www.sepd.df.gov.br/wp-conteudo/uploads/2023/11/cartilha-do-autista.pdf, e veja detalhadamente todos os seus direitos."
  }
]

export function artigoPorId(id: string): Artigo | undefined {
  return artigos.find((a) => a.id === id)
}

export type PostDoPainel = {
  id: string
  titulo: string
  descricao?: string
  data?: string
  capa?: { url?: string; alt?: string }
  capaAlt?: string
}

export function dataPorExtenso(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso)
  if (!m) return iso
  return `${m[3]}/${m[2]}/${m[1]}`
}

/** O artigo do repositório mais os posts do Blog no painel. O mesmo id não duplica. */
export function juntarArtigos(painel: PostDoPainel[] | undefined, autorPainel: string): Artigo[] {
  const porId = new Map<string, Artigo>()
  for (const artigo of artigos) porId.set(artigo.id, artigo)
  for (const post of painel ?? []) {
    if (!post.id || !post.titulo) continue
    const ja = porId.get(post.id)
    const capaHttp = post.capa?.url?.startsWith('http') ? post.capa.url : undefined
    porId.set(post.id, {
      id: post.id,
      titulo: post.titulo,
      dataIso: (post.data || ja?.dataIso || '').slice(0, 10),
      data: post.data ? dataPorExtenso(post.data) : ja?.data || '',
      autor: ja?.autor || autorPainel,
      capa: capaHttp || ja?.capa || '',
      capaAlt: post.capaAlt || post.capa?.alt || ja?.capaAlt || '',
      corpo: ja?.corpo || '',
    })
  }
  return [...porId.values()].sort((a, b) => (a.dataIso < b.dataIso ? 1 : a.dataIso > b.dataIso ? -1 : 0))
}
