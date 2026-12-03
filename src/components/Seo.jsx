import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getSeo, getJsonLd, getHeadTags } from '../data/seo.js'

// Keeps <head> in step with the current page during in-browser navigation.
// The same tags are written into each page's HTML at build time.
export default function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const seo = getSeo(pathname)
    document.title = seo.title
    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
    for (const [tag, id, value] of getHeadTags(seo)) {
      const el = document.createElement(tag)
      for (const [k, v] of Object.entries({ ...id, ...value, 'data-seo': '' })) el.setAttribute(k, v)
      document.head.appendChild(el)
    }
    const data = getJsonLd(seo)
    if (data) {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.setAttribute('data-seo', '')
      s.textContent = JSON.stringify(data)
      document.head.appendChild(s)
    }
  }, [pathname])
  return null
}
