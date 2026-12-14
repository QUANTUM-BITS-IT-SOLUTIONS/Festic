import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  ChevronDown,
  MapPin,
  Menu,
  Sparkles,
  Ticket,
  User,
  X,
} from 'lucide-react'
import { BrandLogo } from '@/components/common/BrandLogo'
import { Button } from '@/components/ui/button'
import { CITIES } from '@/data/cities'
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
  const { selectedCitySlug, setSelectedCitySlug, demoUser, demoBookings } = useFestic()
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
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080812]/80 backdrop-blur-xl">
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
              className="flex min-h-[36px] items-center gap-1 rounded-full border border-white/12 bg-[#101020] px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#7546FF]/60 sm:gap-1.5 sm:px-3"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FF4FA3]" />
              <span className="max-w-[78px] truncate sm:max-w-none">{currentCity.name}</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#A5A3B5]" />
            </button>

            {cityMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setCityMenuOpen(false)}
                />
                <div className="absolute left-0 top-full z-40 mt-2 w-56 rounded-2xl border border-white/12 bg-[#121226] p-2 shadow-2xl sm:w-60">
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
                          ? 'bg-[#7546FF]/20 text-white'
                          : 'text-[#D3D1E0] hover:bg-white/[0.06]',
                      )}
                    >
                      <span>
                        {city.name}, <span className="text-xs text-[#A5A3B5]">{city.state}</span>
                      </span>
                      <span className="text-xs text-[#A5A3B5]">{city.eventCount}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Center: Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-3.5 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-white/[0.08] text-white'
                    : 'text-[#A5A3B5] hover:bg-white/[0.04] hover:text-white',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: Tickets & Demo Account */}
        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            to="/my-tickets"
            className="relative inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#101020] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#7546FF]/60"
          >
            <Ticket className="h-4 w-4 text-[#FF4FA3]" />
            <span>My Tickets</span>
            {demoBookings.length > 0 && (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gradient-to-r from-[#7546FF] to-[#FF4FA3] px-1.5 text-[10px] font-bold text-white">
                {demoBookings.length}
              </span>
            )}
          </Link>

          {demoUser ? (
            <Link
              to="/profile"
              className="inline-flex items-center gap-2 rounded-xl border border-[#7546FF]/40 bg-[#7546FF]/15 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#7546FF]/25"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-[#7546FF] to-[#FF4FA3] text-[11px] font-bold">
                {demoUser.avatarInitials}
              </span>
              <span className="max-w-[100px] truncate">{demoUser.name}</span>
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">Login</Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/register">Register</Link>
              </Button>
            </div>
          )}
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
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-white/10 bg-[#0B0B18] px-4 py-4 md:hidden">
          <div className="mb-3 space-y-2 rounded-xl border border-white/10 bg-[#101020] p-3">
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
                      : 'border-white/10 bg-[#080812]/70 text-[#A5A3B5]',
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
                    'rounded-xl px-4 py-3 text-sm font-medium',
                    isActive
                      ? 'bg-[#7546FF]/20 text-white'
                      : 'text-[#A5A3B5] hover:bg-white/5 hover:text-white',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link
              to="/my-tickets"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-white hover:bg-white/5"
            >
              <span className="flex items-center gap-2">
                <Ticket className="h-4 w-4 text-[#FF4FA3]" />
                My Tickets
              </span>
              {demoBookings.length > 0 && (
                <span className="rounded-full bg-[#7546FF] px-2 py-0.5 text-xs font-bold">
                  {demoBookings.length}
                </span>
              )}
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
            {demoUser ? (
              <Button asChild className="col-span-2" onClick={() => setMobileOpen(false)}>
                <Link to="/profile">
                  <User className="h-4 w-4" />
                  Profile ({demoUser.name})
                </Link>
              </Button>
            ) : (
              <>
                <Button variant="outline" asChild onClick={() => setMobileOpen(false)}>
                  <Link to="/login">Login</Link>
                </Button>
                <Button asChild onClick={() => setMobileOpen(false)}>
                  <Link to="/register">Register</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
