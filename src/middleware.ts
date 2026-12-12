import { defineMiddleware } from 'astro:middleware'
import { ORIGEM, hostsQueRedirecionam } from './lib/dominio'

/** Consolida o endereço no domínio próprio. O www já redireciona na Cloudflare. */
export const onRequest = defineMiddleware((context, next) => {
  const host = context.url.hostname
  if (!hostsQueRedirecionam.has(host)) return next()
  const destino = new URL(context.url.pathname + context.url.search, ORIGEM)
  return context.redirect(destino.toString(), 301)
})
