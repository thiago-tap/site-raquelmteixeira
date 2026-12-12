import type { AreaSlug } from './areas'

/** Traço fino, ouro, no lugar das figuras coloridas do site vigente. */
export type NomeIcone =
  | 'coracao'
  | 'semaforo'
  | 'escudo'
  | 'martelo'
  | 'aperto'
  | 'prancheta'
  | 'atendimento'
  | 'qualidade'
  | 'referencia'

export const iconeDaArea: Record<AreaSlug, NomeIcone> = {
  'familia-e-sucessoes': 'prancheta',
  transito: 'semaforo',
  'tea-e-pcd': 'coracao',
  consumidor: 'aperto',
}

export function iconeDaAreaOuPadrao(slug: string): NomeIcone {
  if (slug in iconeDaArea) return iconeDaArea[slug as AreaSlug]
  return 'martelo'
}
