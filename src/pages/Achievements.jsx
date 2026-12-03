import Breadcrumbs from '../components/Breadcrumbs.jsx'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Lightbox from '../components/Lightbox.jsx'
import Carousel from '../components/Carousel.jsx'
import NotFound from './NotFound.jsx'
import { ArrowRight, ExternalLink } from '../components/Icons.jsx'
import { achievements, getAchievement } from '../data/achievements.js'
import { getAchievementImages, getAchievementPhotos } from '../data/media.js'
import { SITE } from '../data/site.js'

// /achievements — overview of all categories
export function AchievementsIndex() {
  return (
    <>
      <section className="border-b border-line bg-navy-50">
        <div className="container-x py-10 lg:py-14">
          <Breadcrumbs />
          <h1 className="mt-2">Our Achievements</h1>
          <p className="mt-3 max-w-2xl text-muted">Events and recognition at Shanti Institute Technical Degree College, Jamo.</p>
        </div>
      </section>
      <section className="section">
        <div className="container-x"><h2 className="sr-only">Achievement categories</h2><AchievementCards /></div>
      </section>
    </>
  )
}

// Category cards (used on the home page and the index page). Whole card opens the category page.
export function AchievementCards() {
  const navigate = useNavigate()
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
      {achievements.map((a) => (
        <li key={a.id} className="card group relative overflow-hidden transition-shadow hover:shadow-[0_10px_28px_-14px_rgba(11,42,91,.45)]">
          <Carousel images={getAchievementImages(a.id, a.title)} compact onOpen={() => navigate(`/achievements/${a.id}`)} rounded="rounded-none" bordered={false} aspect="aspect-[16/10]" label={`${a.title} images`} />
          <div className="p-4 text-center">
            <h3 className="!text-[1.05rem]">
              <Link to={`/achievements/${a.id}`} className="no-underline after:absolute after:inset-0 hover:text-accent-dark">{a.title}</Link>
            </h3>
            <p className="mt-1 text-sm text-muted">{a.intro}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-navy-800">View all <ArrowRight size={15} aria-hidden="true" /></span>
          </div>
        </li>
      ))}
    </ul>
  )
}

// /achievements/:id — every item in the category with its description
export default function AchievementDetail() {
  const { id } = useParams()
  const a = getAchievement(id)
  const [openPhoto, setOpenPhoto] = useState(null)
  if (!a) return <NotFound />

  const photos = getAchievementPhotos(a.id, a.title)

  return (
    <>
      <section className="border-b border-line bg-navy-50">
        <div className="container-x py-10 lg:py-14">
          <Breadcrumbs />
          <h1 className="mt-3">{a.title}</h1>
          <p className="mt-3 max-w-2xl text-[1.05rem] text-muted">{a.intro}</p>
        </div>
      </section>

      <section className="section" aria-label={a.title}>
        <div className="container-x">
          {a.items.length > 0 && (
            <ul className="mb-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {a.items.map((it) => (
                <li key={it.title} className="card p-5">
                  <h2 className="!font-sans !text-lg !font-bold">{it.title}</h2>
                  <p className="mt-2 text-[0.95rem] text-muted">{it.description}</p>
                  {it.link === 'google' && SITE.googleListingUrl && (
                    <a href={SITE.googleListingUrl} target="_blank" rel="noopener noreferrer" className="link-arrow mt-3 text-sm">View on Google Maps <ExternalLink size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
                  )}
                </li>
              ))}
            </ul>
          )}

          {photos.length > 0 && (
            <div>
              <h2 className="!text-2xl">Photographs</h2>
              <p className="mt-1 text-muted">{photos.length} photographs. Tap a picture to view it larger.</p>
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {photos.map((ph, i) => (
                  <li key={ph.src}>
                    <button type="button" onClick={() => setOpenPhoto(i)} aria-label={`View larger: ${ph.title}`}
                      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-line bg-navy-50">
                      <img src={ph.src} alt={ph.alt} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 md:group-hover:scale-[1.04]" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <h2 className="mt-14 !text-2xl">More achievements</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {achievements.filter((x) => x.id !== a.id).map((x) => (
              <li key={x.id}><Link to={`/achievements/${x.id}`} className="btn btn-outline btn-sm">{x.title}</Link></li>
            ))}
          </ul>
        </div>
      </section>
      {openPhoto !== null && <Lightbox images={photos} index={openPhoto} onChange={setOpenPhoto} onClose={() => setOpenPhoto(null)} />}
    </>
  )
}
