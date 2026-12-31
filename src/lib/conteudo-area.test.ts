import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { conteudoPadraoDasAreas, metaDescricoesDasAreas } from '../data/areas-conteudo.ts'
import { areasPublicadas } from './areas-publicadas.ts'
import {
  conteudoDaArea,
  descricaoSeoDaArea,
  esquemaFaqDaArea,
  partesDoTexto,
  textoEstruturadoDaArea,
} from './conteudo-area.ts'

const slugs = ['consumidor', 'familia-e-sucessoes', 'transito', 'tea-e-pcd'] as const

describe('conteudoDaArea', () => {
  it('lê título, seções, passos e perguntas do markdown autorizado', () => {
    for (const slug of slugs) {
      const conteudo = conteudoDaArea(conteudoPadraoDasAreas[slug])
      assert.ok(conteudo, slug)
      const tituloEsperado = conteudoPadraoDasAreas[slug].match(/^###\s+(.+)$/m)?.[1]
      assert.equal(conteudo.titulo, tituloEsperado, slug)
      assert.equal(conteudo.faq.length, 5, slug)
      for (const item of conteudo.faq) {
        assert.ok(conteudoPadraoDasAreas[slug].includes(`### ${item.pergunta}`), item.pergunta)
        assert.ok(conteudoPadraoDasAreas[slug].includes(item.resposta), item.pergunta)
      }
      assert.ok(conteudo.introducao.some((bloco) => bloco.tipo === 'paragrafo'), slug)
      assert.ok(conteudo.secoes.some((secao) => secao.titulo === 'Como funciona o atendimento'), slug)
      assert.ok(
        conteudo.secoes.some((secao) => secao.blocos.some((bloco) => bloco.tipo === 'passos' && bloco.itens.length === 3)),
        slug,
      )
      assert.ok(conteudo.faq.every((item) => item.pergunta.endsWith('?') && item.resposta.length > 20), slug)
    }
  })

  it('não trata um resumo curto como texto estruturado', () => {
    assert.equal(textoEstruturadoDaArea('Consignado não contratado, cobrança indevida e negativação.'), false)
    assert.equal(conteudoDaArea('Consignado não contratado, cobrança indevida e negativação.'), undefined)
  })

  it('separa negrito do restante da frase', () => {
    assert.deepEqual(partesDoTexto('**Prazo:** cinco dias.'), [
      { texto: 'Prazo:', forte: true },
      { texto: ' cinco dias.', forte: false },
    ])
  })
})

describe('metaDescricoesDasAreas', () => {
  it('traz uma frase completa, entre 140 e 160 caracteres, para cada área', () => {
    for (const slug of slugs) {
      const descricao = metaDescricoesDasAreas[slug]
      assert.ok(descricao.length >= 140 && descricao.length <= 160, `${slug}: ${descricao.length}`)
      assert.ok(descricao.endsWith('.'), slug)
      assert.equal(descricao.includes('  '), false, slug)
    }
  })
})

describe('descricaoSeoDaArea', () => {
  it('fica entre 140 e 160 caracteres e só usa o texto da página', () => {
    for (const slug of slugs) {
      const conteudo = conteudoDaArea(conteudoPadraoDasAreas[slug])
      assert.ok(conteudo, slug)
      const descricao = descricaoSeoDaArea(conteudo)
      assert.ok(descricao.length >= 140 && descricao.length <= 160, `${slug}: ${descricao.length} ${descricao}`)
    }
  })

  it('completa a descrição quando o primeiro parágrafo é curto', () => {
    const conteudo = conteudoDaArea(`### Título curto

Parágrafo curto.

### Situações comuns em que podemos ajudar

Este segundo parágrafo da página completa a meta description com o restante do texto autorizado da área, sem inventar prazo, valor ou promessa.
`)
    assert.ok(conteudo)
    const descricao = descricaoSeoDaArea(conteudo)
    assert.ok(descricao.length >= 140 && descricao.length <= 160, descricao)
  })
})

describe('areasPublicadas', () => {
  it('usa o texto do painel quando a descrição traz seções', () => {
    const markdown = conteudoPadraoDasAreas.consumidor.replace(
      'Consignado não contratado, cobrança indevida e negativação',
      'Texto colado no painel',
    )
    const areas = areasPublicadas([
      {
        id: 'consumidor',
        nome: 'Direito do Consumidor',
        descricao: markdown,
        apoio: 'Apoio curto da área.',
      },
    ])
    const consumidor = areas.find((area) => area.slug === 'consumidor')
    assert.equal(consumidor?.conteudo?.titulo, 'Texto colado no painel')
    assert.equal(consumidor?.resumo, 'Consignado não contratado, cobrança indevida e negativação.')
  })

  it('mantém o texto autorizado quando o painel ainda tem só o resumo curto', () => {
    const areas = areasPublicadas([
      {
        id: 'consumidor',
        nome: 'Direito do Consumidor',
        descricao: 'Consignado não contratado, cobrança indevida e negativação.',
        apoio: 'Empréstimo não contratado, cobrança indevida, negativação e restituição de valores.',
      },
    ])
    const consumidor = areas.find((area) => area.slug === 'consumidor')
    assert.equal(consumidor?.conteudo?.titulo, 'Consignado não contratado, cobrança indevida e negativação')
    assert.equal(consumidor?.conteudo?.faq.length, 5)
    assert.equal(consumidor?.descricaoSeo, metaDescricoesDasAreas.consumidor)
  })

  it('usa a meta description do painel quando ela existe', () => {
    const meta =
      'Meta do painel para a área de consumidor, com frase completa e tamanho suficiente para a busca.'
    const areas = areasPublicadas([
      {
        id: 'consumidor',
        nome: 'Direito do Consumidor',
        descricao: 'Consignado não contratado, cobrança indevida e negativação.',
        descricaoSeo: meta,
        apoio: 'Empréstimo não contratado, cobrança indevida, negativação e restituição de valores.',
      },
    ])
    const consumidor = areas.find((area) => area.slug === 'consumidor')
    assert.equal(consumidor?.descricaoSeo, meta)
  })

  it('monta FAQPage com as perguntas da página', () => {
    const conteudo = conteudoDaArea(conteudoPadraoDasAreas.transito)
    assert.ok(conteudo)
    const esquema = esquemaFaqDaArea(conteudo.faq)
    assert.equal(esquema?.['@type'], 'FAQPage')
    assert.ok(Array.isArray(esquema?.mainEntity))
    assert.deepEqual(
      esquema?.mainEntity,
      conteudo.faq.map((item) => ({
        '@type': 'Question',
        name: item.pergunta,
        acceptedAnswer: { '@type': 'Answer', text: item.resposta },
      })),
    )
  })

  it('mostra descrição em texto simples do painel quando ela não é o resumo curto', () => {
    const areas = areasPublicadas([
      {
        id: 'consumidor',
        nome: 'Direito do Consumidor',
        descricao: 'Texto personalizado do painel, sem seções.',
        apoio: 'Apoio curto da área.',
      },
    ])
    const consumidor = areas.find((area) => area.slug === 'consumidor')
    assert.equal(consumidor?.conteudo, undefined)
    assert.deepEqual(consumidor?.paragrafos, ['Texto personalizado do painel, sem seções.'])
  })
})
