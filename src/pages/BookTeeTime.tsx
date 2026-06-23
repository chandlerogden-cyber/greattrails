import { useState } from 'react'
import { ExternalLink, AlertCircle } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'

const BOOKING_URL =
  import.meta.env.VITE_TEE_TIME_URL ||
  'https://app.clubcaddie.com/v3/reservations/great-trail-golf-course'

export default function BookTeeTime() {
  const [iframeError, setIframeError] = useState(false)
  const [loaded, setLoaded] = useState(false)

  return (
    <div className="flex flex-col h-dvh">
      <TopBar
        title="Book Tee Time"
        showBack
        right={
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-turf-600 p-1 active:opacity-60"
            aria-label="Open in browser"
          >
            <ExternalLink size={18} />
          </a>
        }
      />

      <div className="flex-1 relative bg-cream-100">
        {/* Loading skeleton */}
        {!loaded && !iframeError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6">
            <div className="w-14 h-14 rounded-full bg-turf-100 flex items-center justify-center animate-pulse">
              <span className="text-2xl">⛳</span>
            </div>
            <p className="text-turf-500 text-sm text-center">Loading booking calendar…</p>
          </div>
        )}

        {/* iframe embed */}
        {!iframeError && (
          <iframe
            src={BOOKING_URL}
            title="Book a Tee Time"
            className={`w-full h-full border-0 transition-opacity duration-300
                        ${loaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setLoaded(true)}
            onError={() => setIframeError(true)}
            allow="payment"
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
          />
        )}

        {/* Fallback if iframe is blocked */}
        {iframeError && (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center gap-4">
            <div className="w-14 h-14 rounded-full bg-turf-100 flex items-center justify-center">
              <AlertCircle size={24} className="text-turf-500" />
            </div>
            <div>
              <h3 className="font-display font-bold text-turf-800 text-lg mb-1">
                Open in Browser
              </h3>
              <p className="text-turf-500 text-sm leading-relaxed">
                Tap the button below to book your tee time on our secure booking site.
              </p>
            </div>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-2"
            >
              <ExternalLink size={18} />
              Book Tee Time
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
