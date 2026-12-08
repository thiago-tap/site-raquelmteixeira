import type { APIRoute } from 'astro'
import { cabecalhosDoRobots, origemPublica, textoDoRobots } from '../lib/sitemap'
import { buscarVitrine } from '../lib/vitrine'

export const prerender = false

export const GET: APIRoute = async ({ url }) => {
  const dados = await buscarVitrine()
  const origem = origemPublica(dados.tenant?.url, url.origin)
  return new Response(textoDoRobots(origem), { headers: cabecalhosDoRobots })
}
