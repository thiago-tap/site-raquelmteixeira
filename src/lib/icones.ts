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
  'tea-e-pcd': 'coracao',
  transito: 'semaforo',
  lgpd: 'escudo',
  penal: 'martelo',
  consumidor: 'aperto',
  'familia-e-sucessoes': 'prancheta',
}
