import { Link } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import CourseGrid from '../components/CourseGrid.jsx'

export default function Courses() {
  return (
    <>
      <section className="border-b border-line bg-navy-50">
        <div className="container-x py-10 lg:py-14">
          <Breadcrumbs />
          <h1 className="mt-2">Courses at Shanti Institute, Jamo</h1>
          <p className="mt-3 max-w-2xl text-muted">Computer, accounting and technical skill courses at Barauli Road, Jamo Bazar, Bihar. Open a course for details, or <Link to="/contact" className="font-semibold underline underline-offset-2">ask about admission</Link>.</p>
        </div>
      </section>
      <section className="section" aria-label="Course list">
        <div className="container-x"><h2 className="sr-only">All courses</h2><CourseGrid /></div>
      </section>
    </>
  )
}
