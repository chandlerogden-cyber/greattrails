import { useEffect, useState } from 'react'
import { Tag, Loader2, ExternalLink } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import { supabase, Deal } from '../lib/supabase'

export default function Deals() {
  const [deals, setDeals] = useState<Deal[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('deals')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setDeals(data ?? [])
        setLoading(false)
      })
  }, [])

  function daysLeft(expiresAt: string | null) {
    if (!expiresAt) return null
    const diff = Math.ceil((new Date(expiresAt).getTime() - Date.now()) / 86400000)
    if (diff < 0) return null
    if (diff === 0) return 'Expires today'
    if (diff === 1) return '1 day left'
    return `${diff} days left`
  }

  return (
    <>
      <TopBar title="Deals & Specials" showBack />
      <PageWrapper>
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 size={24} className="animate-spin text-turf-400" />
          </div>
        ) : deals.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Tag size={40} className="text-turf-200 mb-3" />
            <p className="text-turf-500 font-medium">No active deals right now</p>
            <p className="text-turf-400 text-sm mt-1">Check back soon for specials and offers</p>
            <a
              href="https://greattrailgc.com/hot-deals-specials/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-6"
            >
              <ExternalLink size={16} />
              See deals on website
            </a>
          </div>
        ) : (
          <section className="space-y-3">
            {deals.map((deal) => {
              const remaining = daysLeft(deal.expires_at)
              return (
                <div key={deal.id} className="gt-card overflow-hidden">
                  {deal.image_url && (
                    <img src={deal.image_url} alt={deal.title} className="w-full h-36 object-cover" />
                  )}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-bold text-turf-800 text-lg leading-snug flex-1">
                        {deal.title}
                      </h3>
                      {remaining && (
                        <span className="bg-gold-300/30 text-gold-600 text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap">
                          {remaining}
                        </span>
                      )}
                    </div>
                    <p className="text-turf-600 text-sm leading-relaxed mt-1">{deal.description}</p>
                  </div>
                </div>
              )
            })}
          </section>
        )}

        <div className="gt-card p-4 text-center">
          <p className="text-turf-500 text-sm">
            Follow us for the latest offers{' '}
            <a
              href="https://www.facebook.com/profile.php?id=100063539021967"
              target="_blank"
              rel="noopener noreferrer"
              className="text-turf-700 font-semibold underline"
            >
              on Facebook
            </a>
          </p>
        </div>
      </PageWrapper>
    </>
  )
}
