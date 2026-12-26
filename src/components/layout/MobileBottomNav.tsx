import { motion } from 'framer-motion'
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
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/12 bg-[#080812]/75 backdrop-blur-2xl backdrop-saturate-150 pb-safe shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.8)] md:hidden"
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
                    <motion.span
                      layoutId="mobile-nav-indicator"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute top-0 h-[3px] w-10 rounded-full bg-gradient-to-r from-[#7546FF] to-[#FF4FA3] shadow-[0_0_12px_rgba(255,79,163,0.75)]"
                    />
                  )}
                  <Icon
                    className={cn(
                      'h-5 w-5 transition-transform duration-200',
                      isActive && 'scale-110 text-[#FF4FA3]',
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
