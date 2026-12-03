// Runs after `vite build`: writes one HTML file per page (content + metadata + JSON-LD),
// plus sitemap.xml and robots.txt, into dist/.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const server = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const template = await readFile(path.join(dist, 'index.html'), 'utf8')
for (const marker of ['<!--seo-->', '<div id="root"></div>']) {
  if (!template.includes(marker)) throw new Error(`index.html is missing ${marker}`)
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function head(seo) {
  const lines = [`<title>${esc(seo.title)}</title>`]
  for (const [tag, id, value] of server.getHeadTags(seo)) {
    const attrs = Object.entries({ ...id, ...value }).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')
    lines.push(`<${tag} ${attrs} data-seo="">`)
  }
  const data = server.getJsonLd(seo)
  if (data) lines.push(`<script type="application/ld+json" data-seo="">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
  return lines.join('\n    ')
}

for (const route of server.allPaths()) {
  const html = template
    .replace('<!--seo-->', () => head(server.getSeo(route)))
    .replace('<div id="root"></div>', () => `<div id="root">${server.render(route)}</div>`)
  // /courses/adca -> dist/courses/adca.html (served at the clean URL by Vercel "cleanUrls")
  const file = path.join(dist, route === '/' ? 'index.html' : `${route.slice(1)}.html`)
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, html)
}

const urls = server.indexablePaths().map((p) => `  <url><loc>${esc(server.absUrl(p))}</loc></url>`)
await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${server.absUrl('/sitemap.xml')}\n`)
await rm('dist-ssr', { recursive: true, force: true })
console.log(`Pre-rendered ${server.allPaths().length} pages; ${urls.length} in sitemap.`)
