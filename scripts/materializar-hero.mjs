import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const aqui = dirname(fileURLToPath(import.meta.url))
const publicDir = join(aqui, '..', 'public')

/** Arquivos que não entram direto no git: o push de binário foi recusado. */
const midias = [
  ['hero.b64', 'hero.jpg'],
  ['marca.b64', 'marca.png'],
  ['tea.b64', 'conteudo/tea.png'],
]

for (const [origem, relativo] of midias) {
  const destino = join(publicDir, relativo)
  const texto = readFileSync(join(aqui, origem), 'utf8').replace(/\s/g, '')
  const bytes = Buffer.from(texto, 'base64')
  mkdirSync(dirname(destino), { recursive: true })
  if (!existsSync(destino) || !readFileSync(destino).equals(bytes)) {
    writeFileSync(destino, bytes)
  }
}
