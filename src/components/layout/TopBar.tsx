import { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

interface TopBarProps {
  title?: string
  showBack?: boolean
  right?: ReactNode
  transparent?: boolean
}

export function TopBar({ title, showBack = false, right, transparent = false }: TopBarProps) {
  const navigate = useNavigate()

  return (
    <header
      className={`sticky top-0 z-40 flex items-center h-14 px-4 gap-3
                  ${transparent
                    ? 'bg-transparent'
                    : 'bg-white/95 backdrop-blur-md border-b border-cream-200'
                  }`}
      style={{ paddingTop: 'max(env(safe-area-inset-top), 0px)' }}
    >
      {showBack && (
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-turf-600 active:opacity-60 -ml-1"
          aria-label="Go back"
        >
          <ChevronLeft size={20} strokeWidth={2.5} />
          <span className="text-sm font-medium">Back</span>
        </button>
      )}

      {title && (
        <h1 className={`font-display font-bold text-turf-800 text-lg leading-tight
                        ${showBack ? 'flex-1 text-center' : 'flex-1'}`}>
          {title}
        </h1>
      )}

      {right && (
        <div className="ml-auto">{right}</div>
      )}
    </header>
  )
}
