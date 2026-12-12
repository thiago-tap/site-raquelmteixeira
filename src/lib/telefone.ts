/** Dígitos com DDI 55. Número nacional de 10 ou 11 dígitos ganha o código do Brasil. */
export function digitosComPais(numero: string | undefined): string | undefined {
  let digitos = numero?.replace(/\D/g, '') ?? ''
  if (digitos.startsWith('00')) digitos = digitos.slice(2)
  if ((digitos.length === 10 || digitos.length === 11) && !digitos.startsWith('55')) {
    digitos = `55${digitos}`
  }
  if (digitos.length < 12 || digitos.length > 15) return undefined
  return digitos
}

export function telefoneE164(numero: string | undefined): string | undefined {
  const digitos = digitosComPais(numero)
  return digitos ? `+${digitos}` : undefined
}

export function exibicaoDeNumero(numero: string | undefined): string | undefined {
  const digitos = digitosComPais(numero)
  if (!digitos) return undefined
  const nacional = digitos.startsWith('55') ? digitos.slice(2) : digitos
  if (nacional.length === 11) {
    return `(${nacional.slice(0, 2)}) ${nacional.slice(2, 7)}-${nacional.slice(7)}`
  }
  if (nacional.length === 10) {
    return `(${nacional.slice(0, 2)}) ${nacional.slice(2, 6)}-${nacional.slice(6)}`
  }
  return `+${digitos}`
}
