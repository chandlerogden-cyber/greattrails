import { Routes, Route, Link } from 'react-router-dom'
import { Flag, Calendar, PlusCircle, BookOpen } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import BookTeeTime from './BookTeeTime'
import MyTeeTimes from './MyTeeTimes'
import { useAuth } from '../context/AuthContext'

function GolfHome() {
  const { user } = useAuth()

  return (
    <>
      <TopBar title="Golf" />
      <PageWrapper>
        {/* Hero stat bar */}
        <div className="gt-card bg-turf-700 text-white p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center">
              <Flag size={20} className="text-gold-300" strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-turf-200 text-xs">Great Trail Golf Course</p>
              <p className="font-display font-bold text-lg">18-Hole Championship</p>
            </div>
          </div>
        </div>

        {/* Action cards */}
        <section className="space-y-2.5">
          <Link to="/golf/book" className="gt-card flex items-center gap-4 p-4 active:scale-98 transition-transform">
            <div className="w-12 h-12 bg-turf-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Calendar size={22} className="text-turf-700" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-turf-800">Book a Tee Time</p>
              <p className="text-turf-500 text-sm">Reserve online via Club Caddie</p>
            </div>
            <span className="text-turf-300 text-xl">›</span>
          </Link>

          {user && (
            <Link to="/golf/my-tee-times" className="gt-card flex items-center gap-4 p-4 active:scale-98 transition-transform">
              <div className="w-12 h-12 bg-gold-300/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <PlusCircle size={22} className="text-gold-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-turf-800">My Tee Times</p>
                <p className="text-turf-500 text-sm">View and log your bookings</p>
              </div>
              <span className="text-turf-300 text-xl">›</span>
            </Link>
          )}

          <a
            href="https://greattrailgc.com/golf/rates-passes/"
            target="_blank"
            rel="noopener noreferrer"
            className="gt-card flex items-center gap-4 p-4"
          >
            <div className="w-12 h-12 bg-cream-200 rounded-xl flex items-center justify-center flex-shrink-0">
              <BookOpen size={22} className="text-turf-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-turf-800">Rates &amp; Passes</p>
              <p className="text-turf-500 text-sm">Green fees, season passes &amp; more</p>
            </div>
            <span className="text-turf-300 text-xl">›</span>
          </a>
        </section>

        {/* Course details */}
        <section className="gt-card p-4">
          <h2 className="section-heading mb-3">Course Details</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Holes', value: '18' },
              { label: 'Par', value: '71' },
              { label: 'Yardage', value: '6,200+' },
              { label: 'Greens', value: 'Bent Grass' },
            ].map(({ label, value }) => (
              <div key={label} className="bg-cream-100 rounded-xl p-3 text-center">
                <p className="text-turf-500 text-xs font-medium uppercase tracking-wide">{label}</p>
                <p className="font-display text-turf-800 font-bold text-lg mt-0.5">{value}</p>
              </div>
            ))}
          </div>
        </section>
      </PageWrapper>
    </>
  )
}

export default function Golf() {
  return (
    <Routes>
      <Route index element={<GolfHome />} />
      <Route path="book" element={<BookTeeTime />} />
      <Route path="my-tee-times" element={<MyTeeTimes />} />
    </Routes>
  )
}
