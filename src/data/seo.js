// Page metadata and structured data. One source for the build-time pre-render (scripts/prerender.mjs)
// and for in-browser navigation (components/Seo.jsx). Only verified facts belong here:
// no placement, rating, affiliation or accreditation claims.
import { SITE } from './site.js'
import { courses, getCourse } from './courses.js'
import { achievements, getAchievement } from './achievements.js'
import { PLACEMENT } from './placement.js'

export const HOME_TITLE = 'Shanti Institute Technical Degree College, Jamo | Official Website'
const BRAND = 'Shanti Institute Jamo'
export const OG_IMAGE = `${SITE.url}/og-image.jpg`
export const absUrl = (path) => `${SITE.url}${path === '/' ? '/' : path}`

const crumb = (name, path) => ({ name, path })
const HOME = crumb('Home', '/')

const STATIC = {
  '/': {
    title: HOME_TITLE,
    description:
      'Welcome to Shanti Institute Technical Degree College, Jamo, Bihar. Explore courses, academic information, faculty, facilities, admissions and contact details.',
    crumbs: [HOME],
  },
  '/about': {
    title: `About the Institute | ${BRAND}`,
    description:
      'About Shanti Institute Technical Degree College at Jamo Bazar, Siwan, Bihar: a branch of the Shanti Institute network for computer, accounting and technical skill courses.',
    type: 'AboutPage',
    crumbs: [HOME, crumb('About', '/about')],
  },
  '/courses': {
    title: `Computer & Technical Courses in Jamo | ${BRAND}`,
    description:
      'Courses at Shanti Institute, Jamo: ADCA, DCA, Computer Accounting, Tally, DTP, Typing, Computer Operator, AutoCAD, Safety Officer, Store Keeper and Time Keeper.',
    type: 'CollectionPage',
    crumbs: [HOME, crumb('Courses', '/courses')],
  },
  '/achievements': {
    title: `Achievements and Events | ${BRAND}`,
    description: 'Photographs of events, prize distribution and recognition at Shanti Institute Technical Degree College, Jamo, Bihar.',
    type: 'CollectionPage',
    crumbs: [HOME, crumb('Achievements', '/achievements')],
  },
  '/gallery': {
    title: `Photo Gallery | ${BRAND}`,
    description: 'Photo gallery of Shanti Institute Technical Degree College, Jamo Bazar, Bihar: institute events and safety training sessions.',
    type: 'CollectionPage',
    crumbs: [HOME, crumb('Gallery', '/gallery')],
  },
  '/contact': {
    title: `Contact and Admission Enquiry | ${BRAND}`,
    description:
      'Contact Shanti Institute Technical Degree College, Barauli Road, Jamo Bazar, Bihar 841413. Call, WhatsApp, get directions or ask about admission.',
    type: 'ContactPage',
    crumbs: [HOME, crumb('Contact', '/contact')],
  },
  // The placement pages stay out of search results until the institute confirms its written
  // terms (set PLACEMENT.confirmed = true in placement.js).
  '/placement': {
    title: `Placement Information | ${BRAND}`,
    description: 'Placement information from Shanti Institute Technical Degree College, Jamo, and how students are prepared.',
    noindex: !PLACEMENT.confirmed,
    crumbs: [HOME, crumb('Placement', '/placement')],
  },
  '/placement-terms': {
    title: `Placement Terms and Conditions | ${BRAND}`,
    description: 'What to confirm with Shanti Institute, Jamo about placement terms and conditions before enrolling.',
    noindex: !PLACEMENT.confirmed,
    crumbs: [HOME, crumb('Placement', '/placement'), crumb('Terms and conditions', '/placement-terms')],
  },
}

const NOT_FOUND = {
  title: `Page not found | ${BRAND}`,
  description: 'The page you are looking for does not exist.',
  noindex: true,
  notFound: true,
  crumbs: [],
}

function courseSeo(c) {
  const label = c.code && c.code !== c.name ? `${c.name} (${c.code})` : c.name
  const tail = c.syllabusConfirmed === false ? 'Ask the institute for the syllabus, fees and batch timing.' : 'See the syllabus and ask about fees and admission.'
  const duration = c.duration ? ` Duration: ${c.duration}.` : ''
  return {
    title: `${c.code === 'ADCA' || c.code === 'DCA' ? c.code : c.name} Course in Jamo | ${BRAND}`,
    description: `${label} course at Shanti Institute, Jamo Bazar, Bihar.${duration} ${tail}`,
    crumbs: [HOME, crumb('Courses', '/courses'), crumb(c.name, `/courses/${c.id}`)],
  }
}

export function normalisePath(pathname) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/'
}

export function getSeo(pathname) {
  const path = normalisePath(pathname)
  let page = STATIC[path]
  const courseId = path.match(/^\/courses\/([^/]+)$/)?.[1]
  if (courseId && getCourse(courseId)) page = courseSeo(getCourse(courseId))
  const achId = path.match(/^\/achievements\/([^/]+)$/)?.[1]
  const a = achId && getAchievement(achId)
  if (a) {
    page = {
      title: `${a.title} Photos | ${BRAND}`,
      description: `${a.title} at Shanti Institute Technical Degree College, Jamo, Bihar. ${a.intro}`,
      type: 'CollectionPage',
      crumbs: [HOME, crumb('Achievements', '/achievements'), crumb(a.title, path)],
    }
  }
  const found = page || NOT_FOUND
  return { type: 'WebPage', noindex: false, ...found, path, canonical: found.notFound ? null : absUrl(path) }
}

export const indexablePaths = () => allPaths().filter((p) => !getSeo(p).noindex)
export const allPaths = () => [
  ...Object.keys(STATIC),
  ...courses.map((c) => `/courses/${c.id}`),
  ...achievements.map((a) => `/achievements/${a.id}`),
]

// EducationalOrganization (not CollegeOrUniversity: degree-awarding status is not established).
export function getJsonLd(seo) {
  if (seo.notFound) return null
  const orgId = `${SITE.url}/#organization`
  const siteId = `${SITE.url}/#website`
  const graph = [
    {
      '@type': 'EducationalOrganization',
      '@id': orgId,
      name: SITE.name,
      alternateName: SITE.alternateNames,
      url: `${SITE.url}/`,
      logo: `${SITE.url}/favicon.png`,
      image: OG_IMAGE,
      email: SITE.email,
      telephone: SITE.primaryPhone.tel,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE.address.line1,
        addressLocality: 'Jamo Bazar',
        addressRegion: 'Bihar',
        postalCode: '841413',
        addressCountry: 'IN',
      },
      hasMap: SITE.googleListingUrl,
      parentOrganization: { '@type': 'Organization', name: SITE.organizationName, url: SITE.organizationUrl },
    },
    { '@type': 'WebSite', '@id': siteId, url: `${SITE.url}/`, name: SITE.siteName, alternateName: SITE.siteAlternateNames, inLanguage: 'en-IN', publisher: { '@id': orgId } },
    {
      '@type': seo.type,
      '@id': `${seo.canonical}#webpage`,
      url: seo.canonical,
      name: seo.title,
      description: seo.description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': siteId },
      about: { '@id': orgId },
      ...(seo.crumbs.length > 1 ? { breadcrumb: { '@id': `${seo.canonical}#breadcrumb` } } : {}),
    },
  ]
  if (seo.crumbs.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${seo.canonical}#breadcrumb`,
      itemListElement: seo.crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absUrl(c.path) })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

// [tag, identifying attributes, value attributes]
export function getHeadTags(seo) {
  const meta = (key, name, content) => ['meta', { [key]: name }, { content }]
  const tags = [
    meta('name', 'description', seo.description),
    meta('name', 'robots', seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', SITE.siteName),
    meta('property', 'og:locale', 'en_IN'),
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
    meta('property', 'og:image', OG_IMAGE),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', `${SITE.name} logo and name`),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', seo.title),
    meta('name', 'twitter:description', seo.description),
    meta('name', 'twitter:image', OG_IMAGE),
  ]
  if (seo.canonical) tags.push(['link', { rel: 'canonical' }, { href: seo.canonical }], meta('property', 'og:url', seo.canonical))
  if (SITE.googleSiteVerification) tags.push(meta('name', 'google-site-verification', SITE.googleSiteVerification))
  return tags
}
