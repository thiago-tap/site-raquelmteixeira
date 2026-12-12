/** Endereço do escritório como a vitrine publica. Sem `linha`, o objeto não existe. */
export type EnderecoPainel = {
  linha?: string
  complemento?: string
  cidade?: string
  uf?: string
  cep?: string
}

function limpo(valor: unknown): string | undefined {
  if (typeof valor !== 'string') return undefined
  const texto = valor.trim()
  return texto || undefined
}

/**
 * "linha, complemento — cidade/UF, CEP".
 * Cada parte só entra se o painel a enviou.
 */
export function textoDoEndereco(endereco: EnderecoPainel | undefined): string | undefined {
  const linha = limpo(endereco?.linha)
  if (!linha) return undefined
  const esquerda = [linha, limpo(endereco?.complemento)].filter((parte): parte is string => Boolean(parte)).join(', ')
  const cidadeUf = [limpo(endereco?.cidade), limpo(endereco?.uf)].filter((parte): parte is string => Boolean(parte)).join('/')
  const direita = [cidadeUf, limpo(endereco?.cep)].filter((parte): parte is string => Boolean(parte)).join(', ')
  return direita ? `${esquerda} — ${direita}` : esquerda
}

/** PostalAddress do escritório. Sem linha, o JSON-LD mantém o endereço genérico. */
export function postalDoEndereco(endereco: EnderecoPainel | undefined): Record<string, string> | undefined {
  const linha = limpo(endereco?.linha)
  if (!linha) return undefined
  const complemento = limpo(endereco?.complemento)
  const cidade = limpo(endereco?.cidade)
  const uf = limpo(endereco?.uf)
  const cep = limpo(endereco?.cep)
  return {
    '@type': 'PostalAddress',
    streetAddress: [linha, complemento].filter((parte): parte is string => Boolean(parte)).join(', '),
    ...(cidade ? { addressLocality: cidade } : {}),
    ...(uf ? { addressRegion: uf } : {}),
    ...(cep ? { postalCode: cep } : {}),
    addressCountry: 'BR',
  }
}

/** Com escritório, o endereço do painel. Sem ele, cidade e UF da identidade, como o site já publica. */
export function addressDoJsonLd(
  endereco: EnderecoPainel | undefined,
  identidade?: { cidade?: string; uf?: string },
): Record<string, string> {
  return (
    postalDoEndereco(endereco) ?? {
      '@type': 'PostalAddress',
      addressLocality: limpo(identidade?.cidade) || 'Brasília',
      addressRegion: limpo(identidade?.uf) || 'DF',
      addressCountry: 'BR',
    }
  )
}
