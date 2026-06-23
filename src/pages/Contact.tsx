import { Phone, Mail, MapPin, Facebook, Instagram, ExternalLink } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'

const MAPS_URL = 'https://maps.app.goo.gl/2A5YUax1jgf5mENY9'
const EMBED_KEY = import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY

export default function Contact() {
  const mapSrc = EMBED_KEY
    ? `https://www.google.com/maps/embed/v1/place?key=${EMBED_KEY}&q=10154+Great+Trail+Dr,+Minerva,+OH+44657`
    : null

  return (
    <>
      <TopBar title="Contact & Directions" showBack />
      <PageWrapper noPadding>
        <div className="px-4 pt-4 space-y-4">
          {/* Map */}
          <div className="gt-card overflow-hidden">
            {mapSrc ? (
              <iframe
                src={mapSrc}
                title="Great Trail Golf Course location"
                className="w-full h-48 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center h-48 bg-turf-100 gap-2"
              >
                <MapPin size={32} className="text-turf-500" />
                <p className="text-turf-600 text-sm font-medium">Open in Maps</p>
              </a>
            )}
            <div className="p-4">
              <p className="font-semibold text-turf-800">10154 Great Trail Dr.</p>
              <p className="text-turf-500 text-sm">Minerva, OH 44657</p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-2 text-turf-600 text-sm font-semibold"
              >
                <ExternalLink size={14} />
                Get Directions
              </a>
            </div>
          </div>

          {/* Contact list */}
          <section className="gt-card divide-y divide-cream-100">
            <a href="tel:3308686770" className="flex items-center gap-3 p-4 active:bg-cream-50 transition-colors">
              <div className="w-10 h-10 bg-turf-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-turf-700" />
              </div>
              <div>
                <p className="text-xs text-turf-500 font-medium">Pro Shop</p>
                <p className="text-turf-800 font-semibold">(330) 868-6770</p>
              </div>
              <span className="ml-auto text-turf-300">›</span>
            </a>
            <a href="mailto:info@gtgcbrewery.com" className="flex items-center gap-3 p-4 active:bg-cream-50 transition-colors">
              <div className="w-10 h-10 bg-turf-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail size={18} className="text-turf-700" />
              </div>
              <div>
                <p className="text-xs text-turf-500 font-medium">Email</p>
                <p className="text-turf-800 font-semibold">info@gtgcbrewery.com</p>
              </div>
              <span className="ml-auto text-turf-300">›</span>
            </a>
          </section>

          {/* Social */}
          <section className="gt-card p-4">
            <p className="font-semibold text-turf-800 mb-3">Follow Us</p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/profile.php?id=100063539021967"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white rounded-xl py-3 font-semibold text-sm active:opacity-80"
              >
                <Facebook size={18} />
                Facebook
              </a>
              <a
                href="https://www.instagram.com/greattrailgolfcourse"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-br from-purple-500 via-pink-500 to-amber-400 text-white rounded-xl py-3 font-semibold text-sm active:opacity-80"
              >
                <Instagram size={18} />
                Instagram
              </a>
            </div>
          </section>

          {/* Hours note */}
          <section className="gt-card p-4">
            <p className="font-semibold text-turf-800 mb-2">Hours</p>
            <p className="text-turf-500 text-sm leading-relaxed">
              Hours vary seasonally. Call (330) 868-6770 or visit{' '}
              <a href="https://greattrailgc.com" target="_blank" rel="noopener noreferrer"
                className="text-turf-600 underline">greattrailgc.com</a>{' '}
              for current hours.
            </p>
          </section>

          <div className="h-4" />
        </div>
      </PageWrapper>
    </>
  )
}
