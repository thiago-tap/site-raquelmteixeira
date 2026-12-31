export type ParteDeTexto = { texto: string; forte: boolean }

export type ItemDeLista = { titulo?: string; texto: string }

export type BlocoDaArea =
  | { tipo: 'paragrafo'; texto: string }
  | { tipo: 'lista'; itens: ItemDeLista[] }
  | { tipo: 'passos'; itens: Array<{ titulo: string; texto: string }> }

export type SecaoDaArea = {
  titulo: string
  blocos: BlocoDaArea[]
}

export type PerguntaDaArea = {
  pergunta: string
  resposta: string
}

export type ConteudoDaArea = {
  titulo: string
  introducao: BlocoDaArea[]
  secoes: SecaoDaArea[]
  faq: PerguntaDaArea[]
}

function tituloDeFaq(nome: string): boolean {
  const limpo = nome.replace(/:$/, '').trim().toLowerCase()
  return limpo === 'perguntas frequentes' || limpo === 'faq'
}

export function textoSemMarcacao(texto: string): string {
  return texto.replace(/\*\*(.+?)\*\*/g, '$1')
}

export function textoEstruturadoDaArea(valor: string | undefined): boolean {
  if (!valor) return false
  return /^###\s+\S/m.test(valor)
}

export function partesDoTexto(texto: string): ParteDeTexto[] {
  const partes: ParteDeTexto[] = []
  const padrao = /\*\*(.+?)\*\*/g
  let cursor = 0
  for (const achado of texto.matchAll(padrao)) {
    const inicio = achado.index ?? 0
    if (inicio > cursor) partes.push({ texto: texto.slice(cursor, inicio), forte: false })
    partes.push({ texto: achado[1] ?? '', forte: true })
    cursor = inicio + achado[0].length
  }
  if (cursor < texto.length) partes.push({ texto: texto.slice(cursor), forte: false })
  return partes.length ? partes : [{ texto, forte: false }]
}

function itemDaLinha(linha: string): ItemDeLista {
  const comTitulo = linha.match(/^\*\*(.+?)\*\*\s*(.*)$/)
  if (!comTitulo) return { texto: linha }
  const titulo = comTitulo[1]?.replace(/:$/, '').trim()
  const resto = (comTitulo[2] ?? '').replace(/^:\s*/, '').trim()
  return titulo ? { titulo, texto: resto } : { texto: linha }
}

function blocosDe(linhas: string[]): BlocoDaArea[] {
  const blocos: BlocoDaArea[] = []
  let paragrafo: string[] = []
  let lista: ItemDeLista[] = []
  let passos: Array<{ titulo: string; texto: string }> = []

  const fecharParagrafo = () => {
    const texto = paragrafo.join(' ').replace(/\s+/g, ' ').trim()
    if (texto) blocos.push({ tipo: 'paragrafo', texto })
    paragrafo = []
  }
  const fecharLista = () => {
    if (lista.length) blocos.push({ tipo: 'lista', itens: lista })
    lista = []
  }
  const fecharPassos = () => {
    if (passos.length) blocos.push({ tipo: 'passos', itens: passos })
    passos = []
  }

  for (const bruta of linhas) {
    const linha = bruta.trim()
    if (!linha) {
      fecharParagrafo()
      fecharLista()
      fecharPassos()
      continue
    }
    const passo = linha.match(/^\d+\.\s+(.*)$/)
    if (passo) {
      fecharParagrafo()
      fecharLista()
      const item = itemDaLinha(passo[1] ?? '')
      passos.push({ titulo: item.titulo || item.texto, texto: item.titulo ? item.texto : '' })
      continue
    }
    const marcador = linha.match(/^[-*]\s+(.*)$/)
    if (marcador) {
      fecharParagrafo()
      fecharPassos()
      lista.push(itemDaLinha(marcador[1] ?? ''))
      continue
    }
    fecharLista()
    fecharPassos()
    paragrafo.push(linha)
  }
  fecharParagrafo()
  fecharLista()
  fecharPassos()
  return blocos
}

export function conteudoDaArea(markdown: string): ConteudoDaArea | undefined {
  if (!textoEstruturadoDaArea(markdown)) return undefined
  const linhas = markdown.replace(/\r\n/g, '\n').split('\n')
  let titulo = ''
  const introducao: string[] = []
  const secoes: Array<{ titulo: string; linhas: string[] }> = []
  const faq: PerguntaDaArea[] = []
  let secaoAtual: { titulo: string; linhas: string[] } | undefined
  let perguntaAtual: { pergunta: string; linhas: string[] } | undefined
  let emFaq = false

  const fecharPergunta = () => {
    if (!perguntaAtual) return
    const resposta = perguntaAtual.linhas.join(' ').replace(/\s+/g, ' ').trim()
    if (perguntaAtual.pergunta && resposta) faq.push({ pergunta: perguntaAtual.pergunta, resposta })
    perguntaAtual = undefined
  }

  for (const bruta of linhas) {
    const cabeca = bruta.trim().match(/^###\s+(.+)$/)
    if (cabeca) {
      const nome = cabeca[1]?.trim() ?? ''
      if (!titulo) {
        titulo = nome
        continue
      }
      if (tituloDeFaq(nome)) {
        fecharPergunta()
        if (secaoAtual) secoes.push(secaoAtual)
        secaoAtual = undefined
        emFaq = true
        continue
      }
      if (emFaq) {
        fecharPergunta()
        perguntaAtual = { pergunta: nome, linhas: [] }
        continue
      }
      if (secaoAtual) secoes.push(secaoAtual)
      secaoAtual = { titulo: nome, linhas: [] }
      continue
    }
    if (perguntaAtual) {
      perguntaAtual.linhas.push(bruta)
      continue
    }
    if (secaoAtual) {
      secaoAtual.linhas.push(bruta)
      continue
    }
    if (titulo) introducao.push(bruta)
  }
  fecharPergunta()
  if (secaoAtual) secoes.push(secaoAtual)
  if (!titulo) return undefined
  return {
    titulo,
    introducao: blocosDe(introducao),
    secoes: secoes.map((secao) => ({ titulo: secao.titulo, blocos: blocosDe(secao.linhas) })),
    faq,
  }
}

function paragrafosDoConteudo(conteudo: ConteudoDaArea): string[] {
  const blocos = [...conteudo.introducao, ...conteudo.secoes.flatMap((secao) => secao.blocos)]
  return blocos.flatMap((bloco) => (bloco.tipo === 'paragrafo' ? [textoSemMarcacao(bloco.texto)] : []))
}

function cortarDescricao(texto: string): string {
  if (texto.length <= 160) return texto
  const janela = texto.slice(0, 160)
  const pontuacao = Math.max(janela.lastIndexOf(','), janela.lastIndexOf('.'), janela.lastIndexOf(';'))
  if (pontuacao >= 139) return janela.slice(0, pontuacao + 1).trim()
  const limite = janela.lastIndexOf(' ')
  return (limite >= 140 ? janela.slice(0, limite) : janela).trim()
}

/** Meta description de 140 a 160 caracteres, só com o texto da página. */
export function descricaoSeoDaArea(conteudo: ConteudoDaArea): string {
  const paragrafos = paragrafosDoConteudo(conteudo)
  const primeiro = paragrafos[0] || ''
  if (primeiro.length >= 140) return cortarDescricao(primeiro)
  const partes = [primeiro || conteudo.titulo, conteudo.titulo, ...paragrafos.slice(1), ...conteudo.faq.map((item) => textoSemMarcacao(item.resposta))]
  let atual = ''
  for (const parte of partes) {
    if (!parte || atual.includes(parte)) continue
    const proximo = atual ? `${atual} ${parte}` : parte
    if (proximo.length > 160) return cortarDescricao(atual.length >= 140 ? atual : proximo)
    atual = proximo
    if (atual.length >= 140) return atual
  }
  return atual
}

export function esquemaFaqDaArea(faq: readonly PerguntaDaArea[]): Record<string, unknown> | undefined {
  if (!faq.length) return undefined
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: textoSemMarcacao(item.pergunta),
      acceptedAnswer: { '@type': 'Answer', text: textoSemMarcacao(item.resposta) },
    })),
  }
}
