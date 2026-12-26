// Builds dist/: the splash page plus every folder in weapons/. No dependencies.
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

process.chdir(import.meta.dirname)
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)

const weapons = readdirSync('weapons', { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map(({ name: id }) => {
    for (const file of ['index.html', 'weapon.json', 'cover.webp'])
      if (!existsSync(`weapons/${id}/${file}`)) throw new Error(`weapons/${id} is missing ${file}`)
    return { id, ...JSON.parse(readFileSync(`weapons/${id}/weapon.json`, 'utf8')) }
  })
  .sort((a, b) => a.order - b.order)

const tiles = weapons.map((w) =>
  `<li><a href="./${esc(w.id)}/" style="--tint:${esc(w.tint)}"><img src="./${esc(w.id)}/cover.webp" width="1280" height="720" alt=""><span>${esc(w.name)}</span></a></li>`)

rmSync('dist', { recursive: true, maxRetries: 5, retryDelay: 100, force: true })
cpSync('site', 'dist', { recursive: true })
for (const { id } of weapons) {
  cpSync(`weapons/${id}`, `dist/${id}`, { recursive: true, filter: (file) => !/(make\.mjs|scene\.js|weapon\.json)$/.test(file) })
  // A weapon can generate files of its own.
  if (existsSync(`weapons/${id}/make.mjs`)) (await import(`./weapons/${id}/make.mjs`)).default(`dist/${id}`)
}
writeFileSync('dist/index.html',
  readFileSync('site/index.html', 'utf8').replace('<!-- weapons -->', () => tiles.join('\n')))
console.log(`Built ${weapons.length} weapon(s): ${weapons.map((w) => w.id).join(', ')}`)
