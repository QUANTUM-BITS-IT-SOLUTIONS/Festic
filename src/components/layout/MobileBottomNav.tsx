import { NavLink } from 'react-router-dom'
import { Compass, Home, LayoutGrid, Sparkles } from 'lucide-react'
import { cn } from '@/utils/cn'

export function MobileBottomNav() {
  const items = [
    { label: 'Home', to: '/', icon: Home, matchExact: true },
    { label: 'Discover', to: '/events', icon: Compass },
    { label: 'Genres', to: '/categories', icon: LayoutGrid },
    { label: 'Host', to: '/sell-tickets', icon: Sparkles },
  ]

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#080812]/95 backdrop-blur-xl pb-safe md:hidden"
    >
      <div className="grid h-16 grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.matchExact}
              className={({ isActive }) =>
                cn(
                  'relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors',
                  isActive ? 'text-white' : 'text-[#A5A3B5]',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute top-0 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#7546FF] to-[#FF4FA3]" />
                  )}
                  <Icon
                    className={cn(
                      'h-5 w-5 transition-transform',
                      isActive && 'scale-105 text-[#FF4FA3]',
                    )}
                  />
                  <span className="leading-none">{item.label}</span>
                </>
              )}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
