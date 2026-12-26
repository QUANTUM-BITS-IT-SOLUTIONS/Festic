import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  ChevronDown,
  MapPin,
  Menu,
  Sparkles,
  X,
} from 'lucide-react'
import { BrandLogo } from '@/components/common/BrandLogo'
import { Button } from '@/components/ui/button'
import { CITIES } from '@/data/cities'
import { EVENTS } from '@/data/events'
import { useFestic } from '@/hooks/useFestic'
import { cn } from '@/utils/cn'

const NAV_LINKS = [
  { label: 'Discover', to: '/events' },
  { label: 'Categories', to: '/categories' },
  { label: 'Alwar', to: '/city/alwar' },
  { label: 'Sell Tickets', to: '/sell-tickets' },
]

export function Navbar() {
  const navigate = useNavigate()
  const { selectedCitySlug, setSelectedCitySlug } = useFestic()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cityMenuOpen, setCityMenuOpen] = useState(false)

  const currentCity =
    CITIES.find((c) => c.slug === selectedCitySlug) ?? CITIES[0]

  const handleCitySelect = (slug: string) => {
    setSelectedCitySlug(slug)
    setCityMenuOpen(false)
    navigate(`/city/${slug}`)
  }

  return (
    <header className="glass-nav sticky top-0 z-40 border-b border-white/[0.09]">
      <div className="border-b border-white/5 bg-gradient-to-r from-[#7546FF]/15 via-[#101020] to-[#FF4FA3]/15 px-3 py-1.5 text-center text-[10px] sm:px-4 sm:text-[11px] text-[#D7D4E6]">
        <span className="inline-flex max-w-full items-center gap-1.5 truncate">
          <Sparkles className="h-3 w-3 shrink-0 text-[#FF4FA3]" />
          <span className="truncate">
            Your City. Your Events. Your Festic. • Alwar, Rajasthan
          </span>
        </span>
      </div>

      <div className="container flex h-14 items-center justify-between gap-2 sm:h-16 sm:gap-4">
        {/* Left: Logo + City Pill */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-4">
          <Link to="/" className="flex shrink-0 items-center" onClick={() => setMobileOpen(false)}>
            <span className="sm:hidden">
              <BrandLogo variant="full" height={20} />
            </span>
            <span className="hidden sm:inline-flex">
              <BrandLogo variant="full" height={24} />
            </span>
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setCityMenuOpen((v) => !v)}
              className="glass-pill flex min-h-[36px] items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium text-white transition-all hover:border-[#7546FF]/60 hover:bg-white/[0.09] sm:gap-1.5 sm:px-3"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FF4FA3]" />
              <span className="max-w-[78px] truncate sm:max-w-none">{currentCity.name}</span>
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 shrink-0 text-[#A5A3B5] transition-transform duration-200',
                  cityMenuOpen && 'rotate-180',
                )}
              />
            </button>

            <AnimatePresence>
              {cityMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setCityMenuOpen(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="glass-card absolute left-0 top-full z-40 mt-2 w-56 origin-top-left rounded-2xl p-2 sm:w-60"
                  >
                    <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#A5A3B5]">
                      Active City
                    </p>
                    {CITIES.map((city) => (
                      <button
                        key={city.slug}
                        type="button"
                        onClick={() => handleCitySelect(city.slug)}
                        className={cn(
                          'flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors',
                          city.slug === selectedCitySlug
                            ? 'bg-[#7546FF]/25 text-white'
                            : 'text-[#D3D1E0] hover:bg-white/[0.08]',
                        )}
                      >
                        <span>
                          {city.name}, <span className="text-xs text-[#A5A3B5]">{city.state}</span>
                        </span>
                        <span className="text-xs text-[#A5A3B5]">
                          {EVENTS.filter((e) => e.citySlug === city.slug).length}
                        </span>
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Center: Desktop Nav */}
        <nav className="hidden items-center gap-1 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1 backdrop-blur-md md:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'relative rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors',
                  isActive ? 'text-white' : 'text-[#B2AFC4] hover:text-white',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="glass-pill absolute inset-0 rounded-xl bg-white/[0.1]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Primary CTA */}
        <div className="hidden items-center gap-2.5 md:flex">
          <Button size="sm" asChild>
            <Link to="/events">Explore Events</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#101020] text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#0B0B18]/85 backdrop-blur-2xl md:hidden"
          >
            <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto px-4 py-4">
              <div className="glass-panel mb-3 space-y-2 rounded-xl p-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A5A3B5]">
                  <MapPin className="h-3.5 w-3.5 text-[#FF4FA3]" />
                  <span>Select City</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {CITIES.map((city) => (
                    <button
                      key={city.slug}
                      type="button"
                      onClick={() => {
                        handleCitySelect(city.slug)
                        setMobileOpen(false)
                      }}
                      className={cn(
                        'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
                        city.slug === selectedCitySlug
                          ? 'border-[#7546FF] bg-[#7546FF]/20 text-white'
                          : 'border-white/10 bg-[#080812]/60 text-[#A5A3B5]',
                      )}
                    >
                      {city.name}, {city.state}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-[#7546FF]/25 text-white'
                          : 'text-[#A5A3B5] hover:bg-white/5 hover:text-white',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
