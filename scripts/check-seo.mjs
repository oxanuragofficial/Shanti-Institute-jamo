// Checks the built site in dist/. Run `npm run build` first, then `npm test`.
import { readFile, readdir, stat } from 'node:fs/promises'
import path from 'node:path'

const dist = path.resolve('dist')
const BASE = 'https://sitdcjamo.vercel.app'
const SITE_NAME = 'Shanti Institute Jamo'
const OFFICIAL_NAME = 'Shanti Institute Technical Degree College, Jamo'
const errors = []
const fail = (page, msg) => errors.push(`${page}: ${msg}`)
const exists = (f) => stat(f).then((s) => s.isFile(), () => false)

async function htmlFiles(dir) {
  const out = []
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...(await htmlFiles(p)))
    else if (e.name.endsWith('.html') && e.name !== '404.html' && !/^google[0-9a-f]+\.html$/.test(e.name)) out.push(p)
  }
  return out
}
const routeOf = (f) => {
  const r = '/' + path.relative(dist, f).replace(/\\/g, '/').replace(/\.html$/, '')
  return r === '/index' ? '/' : r
}
const redirects = JSON.parse(await readFile('vercel.json', 'utf8')).redirects.map((r) => r.source)
const pages = new Map()
for (const f of await htmlFiles(dist)) pages.set(routeOf(f), await readFile(f, 'utf8'))

const titles = new Map()
const descriptions = new Map()
const indexable = new Set()
for (const [route, html] of pages) {
  const one = (re, name) => {
    const m = [...html.matchAll(re)]
    if (m.length !== 1) fail(route, `expected one ${name}, found ${m.length}`)
    return m[0]?.[1]
  }
  const title = one(/<title>([^<]*)<\/title>/g, 'title')
  const desc = one(/<meta name="description" content="([^"]*)"/g, 'description')
  const canonical = one(/<link rel="canonical" href="([^"]*)"/g, 'canonical')
  const robots = one(/<meta name="robots" content="([^"]*)"/g, 'robots')
  one(/<h1[\s>]()/g, 'h1')
  for (const p of ['og:title', 'og:description', 'og:image', 'og:url']) one(new RegExp(`<meta property="${p}" content="([^"]*)"`, 'g'), p)
  one(/<meta name="twitter:card" content="([^"]*)"/g, 'twitter:card')
  if (titles.has(title)) fail(route, `title duplicates ${titles.get(title)}`)
  if (descriptions.has(desc)) fail(route, `description duplicates ${descriptions.get(desc)}`)
  titles.set(title, route)
  descriptions.set(desc, route)
  const url = BASE + (route === '/' ? '/' : route)
  if (canonical !== url) fail(route, `canonical is ${canonical}`)
  if (!robots?.includes('noindex')) indexable.add(url)

  try {
    const raw = one(/<script type="application\/ld\+json" data-seo="">(.*?)<\/script>/gs, 'JSON-LD block')
    const graph = JSON.parse(raw)['@graph']
    // Site identity: the website is "Shanti Institute Jamo"; the organization keeps its full name.
    const sites = graph.filter((n) => n['@type'] === 'WebSite')
    const orgs = graph.filter((n) => n['@type'] === 'EducationalOrganization')
    if (sites.length !== 1) fail(route, `expected one WebSite entity, found ${sites.length}`)
    if (orgs.length !== 1) fail(route, `expected one EducationalOrganization, found ${orgs.length}`)
    const [site] = sites
    const [org] = orgs
    if (site?.name !== SITE_NAME) fail(route, `WebSite name is ${site?.name}`)
    if (site?.url !== `${BASE}/`) fail(route, `WebSite url is ${site?.url}`)
    if (!site?.alternateName?.includes(OFFICIAL_NAME)) fail(route, 'WebSite alternateName lacks the official name')
    if (site?.alternateName?.includes(SITE_NAME)) fail(route, 'WebSite alternateName repeats its own name')
    if (org?.name !== OFFICIAL_NAME) fail(route, `organization name is ${org?.name}`)
    if (site?.publisher?.['@id'] !== org?.['@id']) fail(route, 'WebSite publisher does not reference the organization')
    const siteNames = [...html.matchAll(/<meta property="og:site_name" content="([^"]*)"/g)].map((m) => m[1])
    if (siteNames.length !== 1 || siteNames[0] !== SITE_NAME) fail(route, `og:site_name is ${JSON.stringify(siteNames)}`)
    if (/application-name|apple-mobile-web-app-title/.test(html)) fail(route, 'extra site-name meta tag could conflict')
    for (const type of ['EducationalOrganization', 'WebSite']) if (!graph.some((n) => n['@type'] === type)) fail(route, `JSON-LD lacks ${type}`)
    if (!route.startsWith('/placement') && /placement|aggregateRating|accredit|affiliat/i.test(raw)) fail(route, 'JSON-LD contains an unverified claim')
  } catch (e) {
    fail(route, `invalid JSON-LD (${e.message})`)
  }

  // internal links and files
  for (const [, ref] of html.matchAll(/\s(?:href|src|srcSet|srcset)="(\/[^"]*)"/g)) {
    const clean = ref.split(/[?#]/)[0]
    if (pages.has(clean) || redirects.includes(clean)) continue
    if (!(await exists(path.join(dist, clean)))) fail(route, `broken reference ${ref}`)
  }
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt=/.test(img)) fail(route, `image without alt: ${img.slice(0, 80)}`)
}

const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8')
const locs = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1])
if (new Set(locs).size !== locs.length) fail('sitemap.xml', 'duplicate URLs')
for (const u of locs) if (!indexable.has(u)) fail('sitemap.xml', `${u} is missing or noindex`)
for (const u of indexable) if (!locs.includes(u)) fail('sitemap.xml', `${u} is indexable but not listed`)
const robotsTxt = await readFile(path.join(dist, 'robots.txt'), 'utf8')
if (!robotsTxt.includes(`Sitemap: ${BASE}/sitemap.xml`)) fail('robots.txt', 'sitemap line missing')
if (/^Disallow: \S/m.test(robotsTxt)) fail('robots.txt', 'something is blocked')
if (!(await exists(path.join(dist, '404.html')))) fail('404.html', 'missing')
if (!pages.get('/')?.includes('<title>Shanti Institute Technical Degree College, Jamo | Official Website</title>')) fail('/', 'home title')

if (errors.length) {
  console.error(errors.join('\n'))
  console.error(`\n${errors.length} problem(s)`)
  process.exit(1)
}
console.log(`OK: ${pages.size} pages, ${locs.length} sitemap URLs; titles, descriptions, canonicals, JSON-LD, links and alt text pass.`)
