import { NavLink, useLocation } from 'react-router-dom'
import { Compass, Home, LayoutGrid, Ticket, User } from 'lucide-react'
import { useFestic } from '@/hooks/useFestic'
import { cn } from '@/utils/cn'

export function MobileBottomNav() {
  const { pathname } = useLocation()
  const { demoUser, demoBookings } = useFestic()

  const items = [
    { label: 'Home', to: '/', icon: Home, matchExact: true },
    { label: 'Discover', to: '/events', icon: Compass },
    { label: 'Genres', to: '/categories', icon: LayoutGrid },
    {
      label: 'Tickets',
      to: '/my-tickets',
      icon: Ticket,
      badge: demoBookings.length,
    },
    {
      label: demoUser ? 'Profile' : 'Account',
      to: demoUser ? '/profile' : '/login',
      icon: User,
      activePaths: ['/profile', '/login', '/register'],
    },
  ]

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#080812]/95 backdrop-blur-xl pb-safe md:hidden"
    >
      <div className="grid h-16 grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon
          const customActive = item.activePaths?.includes(pathname)

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.matchExact}
              className={({ isActive }) => {
                const active = customActive ?? isActive
                return cn(
                  'relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors',
                  active ? 'text-white' : 'text-[#A5A3B5]',
                )
              }}
            >
              {({ isActive }) => {
                const active = customActive ?? isActive
                return (
                  <>
                    {active && (
                      <span className="absolute top-0 h-0.5 w-8 rounded-full bg-gradient-to-r from-[#7546FF] to-[#FF4FA3]" />
                    )}
                    <div className="relative">
                      <Icon
                        className={cn(
                          'h-5 w-5 transition-transform',
                          active && 'scale-105 text-[#FF4FA3]',
                        )}
                      />
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gradient-to-r from-[#7546FF] to-[#FF4FA3] px-1 text-[9px] font-bold text-white">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <span className="leading-none">{item.label}</span>
                  </>
                )
              }}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
