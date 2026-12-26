// Local preview: builds, serves dist/ at /weapons/ like the live site, and
// rebuilds and reloads the browser when a file changes. No dependencies.
import { spawnSync } from 'node:child_process'
import { readFile } from 'node:fs/promises'
import { watch } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'

process.chdir(import.meta.dirname)
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json',
}
const reload = '<script>new EventSource("/__reload").onmessage = () => location.reload()</script>'
const pages = new Set()
const build = () => spawnSync(process.execPath, ['build.mjs'], { stdio: 'inherit' }).status === 0

const server = createServer(async (req, res) => {
  let path
  try { path = decodeURIComponent(req.url.split('?')[0]) } catch { return res.writeHead(400).end() }
  if (path === '/__reload') {
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' }).write(':\n\n')
    pages.add(res)
    return req.on('close', () => pages.delete(res))
  }
  if (!path.startsWith('/weapons/')) return res.writeHead(302, { location: '/weapons/' }).end()
  const file = normalize(path.slice('/weapons'.length) + (path.endsWith('/') ? 'index.html' : ''))
  try {
    let body = await readFile(join('dist', file))
    if (extname(file) === '.html') body = body + reload
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(body)
  } catch {
    res.writeHead(404).end('Not found')
  }
})

let port = Number(process.env.PORT) || 3000
server.on('error', (e) => {
  if (e.code !== 'EADDRINUSE') throw e
  server.listen(++port, 'localhost')
})
server.on('listening', () => console.log(`\n  http://localhost:${port}/weapons/\n\n  Watching for changes. Ctrl+C to stop.\n`))

if (!build()) process.exit(1)
server.listen(port, 'localhost')

let timer
const changed = () => {
  clearTimeout(timer)
  timer = setTimeout(() => { if (build()) for (const page of pages) page.write('data: reload\n\n') }, 150)
}
for (const dir of ['site', 'weapons', 'engine']) watch(dir, { recursive: true }, changed)
watch('build.mjs', changed)
