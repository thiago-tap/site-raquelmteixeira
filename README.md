# site-raquelmteixeira

Site da advogada **Raquel Moreira Teixeira** (Estúdio Sites, origem Git).

| | |
| --- | --- |
| Site no ar hoje | https://raquelmteixeira.adv.br/ (WordPress — permanece até o cutover) |
| Slug | `raquelmteixeira` |
| Worker | `site-raquelmteixeira` |
| Vitrine | `GET /api/site-vitrine/raquelmteixeira` (fallback local enquanto o tenant não existe) |

Prévia pelo workflow `publicar-site-git.yml` do monorepo:

```bash
gh workflow run publicar-site-git.yml \
  -f tenant=raquelmteixeira \
  -f repoUrl=https://github.com/thiago-tap/site-raquelmteixeira
```

O endereço `raquelmteixeira.estudiosites.com.br` só nasce depois que o cliente existir no painel e a publicação avisar o retorno.
