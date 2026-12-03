import { Link, useLocation } from 'react-router-dom'
import { getSeo } from '../data/seo.js'

// Visible breadcrumb trail; the same trail is published as BreadcrumbList structured data.
export default function Breadcrumbs({ current }) {
  const { crumbs } = getSeo(useLocation().pathname)
  if (crumbs.length < 2) return null
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1
          return (
            <li key={c.path} className="flex items-center gap-1.5" aria-current={last ? 'page' : undefined}>
              {last ? (current || c.name) : <><Link to={c.path} className="hover:underline">{c.name}</Link><span aria-hidden="true">/</span></>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
