import { Phone, ExternalLink, Clock } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'

const venues = [
  {
    name: 'Tee House Social',
    tagline: 'Craft beer, cocktails & casual bites',
    description: 'A relaxed social bar adjacent to the course featuring local craft beers, cocktails, and a laid-back atmosphere perfect for the 19th hole.',
    hours: 'Seasonal hours — call ahead',
    phone: '3308686770',
    url: 'https://greattrailgc.com/tee-house-social/',
    emoji: '🍺',
    bg: 'bg-amber-700',
  },
  {
    name: 'Clubhouse Grille',
    tagline: 'Full-service restaurant & bar',
    description: 'Enjoy a full menu of American classics in the main clubhouse. Great for a meal before or after your round, or dining with the family.',
    hours: 'Open daily — hours vary seasonally',
    phone: '3308686770',
    url: 'https://greattrailgc.com/clubhouse-grille/',
    emoji: '🍽️',
    bg: 'bg-turf-700',
  },
]

export default function Dining() {
  return (
    <>
      <TopBar title="Dining" showBack />
      <PageWrapper>
        <p className="text-turf-500 text-sm">
          Great Trail offers two distinct dining experiences — from casual social drinks to a full sit-down restaurant.
        </p>

        {venues.map((v) => (
          <section key={v.name} className="gt-card overflow-hidden">
            {/* Header */}
            <div className={`${v.bg} text-white p-5`}>
              <p className="text-4xl mb-2">{v.emoji}</p>
              <h2 className="font-display font-bold text-xl">{v.name}</h2>
              <p className="text-white/70 text-sm mt-0.5">{v.tagline}</p>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-turf-600 text-sm leading-relaxed">{v.description}</p>

              <div className="flex items-center gap-2 text-turf-500 text-sm">
                <Clock size={14} />
                <span>{v.hours}</span>
              </div>

              <div className="flex gap-2 pt-1">
                <a href={`tel:${v.phone}`} className="btn-outline flex-1 text-sm py-3">
                  <Phone size={16} />
                  Call
                </a>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 text-sm py-3"
                >
                  <ExternalLink size={16} />
                  View Menu
                </a>
              </div>
            </div>
          </section>
        ))}

        <div className="gt-card p-4 text-center">
          <p className="text-turf-500 text-sm">
            Hosting an event or wedding?{' '}
            <a
              href="https://greattrailgc.com/weddings-events/event-inquiry/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-turf-700 font-semibold underline"
            >
              Submit an inquiry
            </a>
          </p>
        </div>
      </PageWrapper>
    </>
  )
}
