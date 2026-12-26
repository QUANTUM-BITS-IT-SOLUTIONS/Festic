import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { BrandLogo } from '@/components/common/BrandLogo'
import { AsymmetricDivider } from '@/components/common/PremiumMotion'
import { CATEGORIES } from '@/data/categories'
import { CITIES } from '@/data/cities'

export function Footer() {
  return (
    <div className="relative mt-6">
      <AsymmetricDivider variant="slant-right" fillColor="rgba(6, 6, 14, 0.78)" />
      <footer className="bg-[#06060E]/78 backdrop-blur-2xl">
      <div className="container py-10 pb-24 md:py-14">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-[1.6fr_1fr_1fr] lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 space-y-4 lg:col-span-1">
            <BrandLogo variant="full" height={26} />
            <p className="max-w-sm text-sm leading-relaxed text-[#A5A3B5]">
              Your City. Your Events. Your Festic. Connecting Alwar with live
              celebrations, concerts, DJ nights, and local event ticketing.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-white">
              Categories
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A5A3B5]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/events?category=${encodeURIComponent(cat.name)}`}
                    className="transition-colors hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities & Links */}
          <div>
            <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A5A3B5]">
              {CITIES.map((city) => (
                <li key={city.slug}>
                  <Link
                    to={`/city/${city.slug}`}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#FF4FA3]" />
                    {city.name}, {city.state}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  to="/sell-tickets"
                  className="inline-flex items-center gap-1 font-medium text-[#D5C3FF] hover:text-white"
                >
                  Host on Festic <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A5A3B5] sm:flex-row">
          <div className="flex flex-col items-center gap-1 text-center sm:flex-row sm:gap-2 sm:text-left">
            <p>© {new Date().getFullYear()} Festic. Crafted for Your City.</p>
            <span className="hidden text-white/25 sm:inline" aria-hidden="true">
              •
            </span>
            <p>
              Designed &amp; developed by{' '}
              <a
                href="https://qbitslabs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#D5C3FF] transition-colors hover:text-white"
              >
                qbitslabs.com
              </a>
            </p>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/events" className="hover:text-white">
              Discover
            </Link>
            <Link to="/categories" className="hover:text-white">
              Categories
            </Link>
            <Link to="/sell-tickets" className="hover:text-white">
              Organisers
            </Link>
          </div>
        </div>
      </div>
      </footer>
    </div>
  )
}
