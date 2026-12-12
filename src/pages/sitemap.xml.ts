import type { APIRoute } from 'astro'
import { juntarArtigos } from '../data/artigos'
import { cabecalhosDoXml, origemPublica, xmlDoSitemap, type ItemDoSitemap } from '../lib/sitemap'
import { areasParaHome, buscarVitrine, marcaDoSite } from '../lib/vitrine'

export const prerender = false

export const GET: APIRoute = async ({ url }) => {
  const dados = await buscarVitrine()
  const origem = origemPublica(dados.tenant?.url, url.origin)
  const artigos = juntarArtigos(dados.blog, marcaDoSite(dados))
  const itens: ItemDoSitemap[] = [
    { caminho: '/' },
    ...areasParaHome(dados)
      .filter((area) => area.temPagina)
      .map((area) => ({ caminho: area.rota })),
    { caminho: '/privacidade/' },
    { caminho: '/conteudo/' },
    ...artigos.map((artigo) => ({
      caminho: `/conteudo/${encodeURIComponent(artigo.id)}/`,
      lastmod: artigo.dataIso,
    })),
  ]
  return new Response(xmlDoSitemap(origem, itens), { headers: cabecalhosDoXml })
}
