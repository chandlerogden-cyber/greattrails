import { Link } from 'react-router-dom'
import { Flag, Bed, UtensilsCrossed, CloudSun, Tag, Phone } from 'lucide-react'
import { PageWrapper } from '../components/layout/PageWrapper'
import { useAuth } from '../context/AuthContext'

const quickActions = [
  { label: 'Book Tee Time', icon: Flag,           to: '/golf/book',    bg: 'bg-turf-700',  text: 'text-white' },
  { label: 'Book Lodging',  icon: Bed,            to: '/explore/lodge', bg: 'bg-turf-600',  text: 'text-white' },
  { label: 'Dining',        icon: UtensilsCrossed, to: '/explore/dining', bg: 'bg-gold-500', text: 'text-turf-900' },
  { label: 'Weather',       icon: CloudSun,        to: '/explore/weather', bg: 'bg-cream-200', text: 'text-turf-700' },
  { label: 'Deals',         icon: Tag,            to: '/explore/deals', bg: 'bg-cream-200', text: 'text-turf-700' },
  { label: 'Contact',       icon: Phone,           to: '/explore/contact', bg: 'bg-cream-200', text: 'text-turf-700' },
]

export default function Home() {
  const { user } = useAuth()
  const firstName = user?.user_metadata?.full_name?.split(' ')[0] ?? null

  return (
    <div className="flex flex-col min-h-full">
      {/* Hero */}
      <div className="relative h-64 bg-turf-800 overflow-hidden flex-shrink-0">
        <img
          src="https://greattrailgc.com/wp-content/uploads/2025/11/svgviewer-png-output4.png"
          alt="Great Trail Golf Course"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
        />
        <div className="hero-gradient absolute inset-0" />

        <div className="relative z-10 flex flex-col justify-end h-full p-5 pb-6">
          <p className="text-gold-300 text-xs font-semibold tracking-[0.15em] uppercase mb-1">
            Northeast Ohio
          </p>
          <h1 className="font-display text-white text-3xl font-bold leading-tight">
            Great Trail<br />Golf Club
          </h1>
          {firstName && (
            <p className="text-cream-200 text-sm mt-1">Welcome back, {firstName} 👋</p>
          )}
        </div>
      </div>

      <PageWrapper>
        {/* Quick actions grid */}
        <section>
          <h2 className="section-heading mb-3">Quick Access</h2>
          <div className="grid grid-cols-3 gap-2.5">
            {quickActions.map(({ label, icon: Icon, to, bg, text }) => (
              <Link
                key={to}
                to={to}
                className={`${bg} ${text} rounded-2xl p-3.5 flex flex-col items-center gap-2
                            active:scale-95 transition-transform duration-100 shadow-card`}
              >
                <Icon size={22} strokeWidth={1.75} />
                <span className="text-[11px] font-semibold text-center leading-tight">{label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Course highlight card */}
        <section className="gt-card">
          <div className="p-4">
            <p className="text-xs font-semibold text-gold-500 tracking-widest uppercase mb-1">
              The Course
            </p>
            <h3 className="font-display text-turf-800 font-bold text-lg mb-1">
              18 Holes in Minerva, OH
            </h3>
            <p className="text-turf-600 text-sm leading-relaxed">
              A scenic championship layout with bent-grass greens, challenging elevation changes,
              and stunning views of the Ohio countryside.
            </p>
            <Link
              to="/golf"
              className="inline-flex items-center mt-3 text-turf-700 text-sm font-semibold gap-1"
            >
              View golf info →
            </Link>
          </div>
        </section>

        {/* Stay & Play promo */}
        <section className="gt-card bg-turf-700 text-white">
          <div className="p-4">
            <p className="text-gold-300 text-xs font-semibold tracking-widest uppercase mb-1">
              Package
            </p>
            <h3 className="font-display font-bold text-xl mb-1">Stay &amp; Play</h3>
            <p className="text-cream-200 text-sm leading-relaxed">
              Combine a round of golf with overnight lodging for our best value package.
            </p>
            <Link
              to="/explore/lodge"
              className="inline-flex items-center mt-3 text-gold-300 text-sm font-semibold gap-1"
            >
              Book your stay →
            </Link>
          </div>
        </section>

        {/* Contact strip */}
        <section className="gt-card">
          <a
            href="tel:3308686770"
            className="flex items-center gap-3 p-4 active:bg-cream-100 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-turf-100 flex items-center justify-center flex-shrink-0">
              <Phone size={18} className="text-turf-700" />
            </div>
            <div>
              <p className="text-xs text-turf-500 font-medium">Call the pro shop</p>
              <p className="text-turf-800 font-semibold">(330) 868-6770</p>
            </div>
            <span className="ml-auto text-turf-400 text-lg">›</span>
          </a>
        </section>

        <div className="h-2" />
      </PageWrapper>
    </div>
  )
}
