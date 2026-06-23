import { NavLink } from 'react-router-dom'
import { Home, Flag, BarChart2, Compass, User } from 'lucide-react'

const tabs = [
  { to: '/',        label: 'Home',    Icon: Home },
  { to: '/golf',    label: 'Golf',    Icon: Flag },
  { to: '/scores',  label: 'Scores',  Icon: BarChart2 },
  { to: '/explore', label: 'Explore', Icon: Compass },
  { to: '/profile', label: 'Profile', Icon: User },
]

export function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md
                 bg-white/95 backdrop-blur-md shadow-nav
                 border-t border-cream-200 z-50 no-select"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex items-stretch h-[4.25rem]">
        {tabs.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center gap-0.5 pt-1
               transition-colors duration-150 active:scale-90
               ${isActive
                 ? 'text-turf-700'
                 : 'text-turf-400 hover:text-turf-600'
               }`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`relative ${isActive ? 'scale-110' : ''} transition-transform`}>
                  <Icon
                    size={24}
                    strokeWidth={isActive ? 2.5 : 1.75}
                    className={isActive ? 'text-turf-700' : 'text-turf-400'}
                  />
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2
                                     w-1 h-1 rounded-full bg-gold-500" />
                  )}
                </div>
                <span className={`text-[10px] font-medium tracking-wide
                                  ${isActive ? 'text-turf-700' : 'text-turf-400'}`}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
