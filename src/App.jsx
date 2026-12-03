import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import { WhatsAppProvider } from './components/WhatsAppChooser.jsx'

import About from './pages/About.jsx'
import Courses from './pages/Courses.jsx'
import CourseDetail from './pages/CourseDetail.jsx'
import Gallery from './pages/Gallery.jsx'
import Contact from './pages/Contact.jsx'
import Placement from './pages/Placement.jsx'
import PlacementTerms from './pages/PlacementTerms.jsx'
import NotFound from './pages/NotFound.jsx'
import AchievementDetail, { AchievementsIndex } from './pages/Achievements.jsx'
import Seo from './components/Seo.jsx'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // wait a tick so the new page has rendered
      const t = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView()
      }, 60)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <WhatsAppProvider>
      <a
        href="#main"
        className="sr-only-focusable fixed left-3 top-3 z-[100] rounded bg-white px-4 py-2 font-semibold text-navy-900 shadow"
      >
        Skip to content
      </a>
      <Seo />
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1} className="min-h-[60vh] outline-none">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/achievements" element={<AchievementsIndex />} />
            <Route path="/achievements/:id" element={<AchievementDetail />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/placement" element={<Placement />} />
            <Route path="/placement-terms" element={<PlacementTerms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
      </main>
      <Footer />
    </WhatsAppProvider>
  )
}
