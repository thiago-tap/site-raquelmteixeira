import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const aqui = dirname(fileURLToPath(import.meta.url))
const destino = join(aqui, '..', 'public', 'hero.jpg')
const texto = readFileSync(join(aqui, 'hero.b64'), 'utf8').replace(/\s/g, '')
const bytes = Buffer.from(texto, 'base64')
mkdirSync(dirname(destino), { recursive: true })
if (!existsSync(destino) || !readFileSync(destino).equals(bytes)) {
  writeFileSync(destino, bytes)
}
