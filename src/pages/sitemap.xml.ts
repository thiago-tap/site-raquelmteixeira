import type { APIRoute } from 'astro'
import { juntarArtigos } from '../data/artigos'
import { areas } from '../lib/areas'
import { cabecalhosDoXml, origemPublica, xmlDoSitemap, type ItemDoSitemap } from '../lib/sitemap'
import { areasPublicadas, buscarVitrine, marcaDoSite } from '../lib/vitrine'

export const prerender = false

export const GET: APIRoute = async ({ url }) => {
  const dados = await buscarVitrine()
  const origem = origemPublica(dados.tenant?.url, url.origin)
  const artigos = juntarArtigos(dados.blog, marcaDoSite(dados))
  const rotasDeArea = new Set<string>([
    ...areas.filter((area) => area.temPagina).map((area) => area.rota),
    ...areasPublicadas(dados)
      .filter((area) => area.temPagina && area.rota.startsWith('/') && !area.rota.startsWith('/#'))
      .map((area) => area.rota),
  ])
  const itens: ItemDoSitemap[] = [
    { caminho: '/' },
    ...[...rotasDeArea].map((caminho) => ({ caminho })),
    { caminho: '/privacidade/' },
    { caminho: '/conteudo/' },
    ...artigos.map((artigo) => ({
      caminho: `/conteudo/${encodeURIComponent(artigo.id)}/`,
      lastmod: artigo.dataIso,
    })),
  ]
  return new Response(xmlDoSitemap(origem, itens), { headers: cabecalhosDoXml })
}
