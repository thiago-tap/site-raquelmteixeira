import { defineMiddleware } from 'astro:middleware'
import { ORIGEM, hostsQueRedirecionam } from './lib/dominio'
import { destinoDoCaminho, urlDeDestino } from './lib/redirecionamentos'

/** Domínio próprio e URLs antigas do WordPress. */
export const onRequest = defineMiddleware((context, next) => {
  const legado = destinoDoCaminho(context.url)
  const hostAlterno = hostsQueRedirecionam.has(context.url.hostname)
  if (!legado && !hostAlterno) return next()

  const destino = legado
    ? urlDeDestino(legado.para)
    : new URL(context.url.pathname + context.url.search, ORIGEM).toString()
  return new Response(null, {
    status: legado?.status ?? 301,
    headers: { Location: destino },
  })
})
