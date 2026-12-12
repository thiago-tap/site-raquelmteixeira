import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { addressDoJsonLd, postalDoEndereco, textoDoEndereco } from './endereco.ts'

const escritorio = {
  linha: 'SCS Quadra 1, Bloco A, sala 10',
  complemento: 'Asa Sul',
  cidade: 'Brasília',
  uf: 'DF',
  cep: '70300-500',
}

describe('textoDoEndereco', () => {
  it('formata linha, complemento, cidade/UF e CEP', () => {
    assert.equal(
      textoDoEndereco(escritorio),
      'SCS Quadra 1, Bloco A, sala 10, Asa Sul — Brasília/DF, 70300-500',
    )
  })

  it('omite complemento, cidade, UF ou CEP quando o painel não envia', () => {
    assert.equal(textoDoEndereco({ linha: 'SCS Quadra 1' }), 'SCS Quadra 1')
    assert.equal(
      textoDoEndereco({ linha: 'SCS Quadra 1', cidade: 'Brasília', uf: 'DF' }),
      'SCS Quadra 1 — Brasília/DF',
    )
    assert.equal(
      textoDoEndereco({ linha: 'SCS Quadra 1', complemento: 'Asa Sul' }),
      'SCS Quadra 1, Asa Sul',
    )
    assert.equal(
      textoDoEndereco({ linha: 'SCS Quadra 1', cep: '70300-500' }),
      'SCS Quadra 1 — 70300-500',
    )
  })

  it('não mostra endereço sem linha', () => {
    assert.equal(textoDoEndereco(undefined), undefined)
    assert.equal(textoDoEndereco({}), undefined)
    assert.equal(textoDoEndereco({ linha: '   ', cidade: 'Brasília', uf: 'DF', cep: '70300-500' }), undefined)
    assert.equal(textoDoEndereco({ cidade: 'Brasília', uf: 'DF' }), undefined)
  })
})

describe('addressDoJsonLd', () => {
  it('publica PostalAddress do escritório quando há linha', () => {
    assert.deepEqual(postalDoEndereco(escritorio), {
      '@type': 'PostalAddress',
      streetAddress: 'SCS Quadra 1, Bloco A, sala 10, Asa Sul',
      addressLocality: 'Brasília',
      addressRegion: 'DF',
      postalCode: '70300-500',
      addressCountry: 'BR',
    })
    assert.deepEqual(addressDoJsonLd(escritorio, { cidade: 'Goiânia', uf: 'GO' }), postalDoEndereco(escritorio))
  })

  it('omite campos que o painel não preencheu', () => {
    assert.deepEqual(addressDoJsonLd({ linha: 'SCS Quadra 1' }), {
      '@type': 'PostalAddress',
      streetAddress: 'SCS Quadra 1',
      addressCountry: 'BR',
    })
  })

  it('sem a chave endereco, usa a cidade e a UF da identidade', () => {
    assert.deepEqual(addressDoJsonLd(undefined, { cidade: 'Goiânia', uf: 'GO' }), {
      '@type': 'PostalAddress',
      addressLocality: 'Goiânia',
      addressRegion: 'GO',
      addressCountry: 'BR',
    })
    assert.deepEqual(addressDoJsonLd(undefined), {
      '@type': 'PostalAddress',
      addressLocality: 'Brasília',
      addressRegion: 'DF',
      addressCountry: 'BR',
    })
    assert.equal('streetAddress' in addressDoJsonLd(undefined), false)
    assert.equal('postalCode' in addressDoJsonLd(undefined), false)
  })
})
