import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { BrandLogo } from '@/components/common/BrandLogo'
import { CATEGORIES } from '@/data/categories'
import { CITIES } from '@/data/cities'

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#06060E]">
      <div className="container py-10 pb-24 md:py-14">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-[1.5fr_1fr_1fr_1.1fr] lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 space-y-4 lg:col-span-1">
            <BrandLogo variant="full" height={26} />
            <p className="max-w-sm text-sm leading-relaxed text-[#A5A3B5]">
              Your City. Your Events. Your Festic. Connecting Alwar with live
              celebrations, concerts, DJ nights, and local event ticketing.
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#101020] px-3 py-2 text-xs text-[#A5A3B5]">
              <ShieldCheck className="h-4 w-4 text-[#7546FF]" />
              <span>Frontend web application • Browser session storage</span>
            </div>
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

          {/* Real Event Contact Desk from Poster */}
          <div className="col-span-2 space-y-4 lg:col-span-1">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              The Filmy Club Helpdesk
            </h4>
            <div className="space-y-2 text-sm text-[#A5A3B5]">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#7546FF]" />
                <a href="tel:9588960664" className="hover:text-white">
                  9588960664
                </a>
                <span>/</span>
                <a href="tel:9667158111" className="hover:text-white">
                  9667158111
                </a>
              </p>
              <p className="text-xs leading-relaxed text-[#A5A3B5]">
                Offline Counters: Shutter Cafe (Jail Circle) &amp; Kagzi Dry
                Fruits (Nangli Circle), Alwar.
              </p>
            </div>
            <p className="rounded-xl border border-amber-400/20 bg-amber-500/5 p-3 text-xs leading-relaxed text-amber-200/85">
              Frontend Demo Notice: Online checkout and real payment gateways
              are not connected. Pass previews generated here are local only.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A5A3B5] sm:flex-row">
          <p>© {new Date().getFullYear()} Festic. Crafted for Your City.</p>
          <div className="flex items-center gap-5">
            <Link to="/events" className="hover:text-white">
              Discover
            </Link>
            <Link to="/my-tickets" className="hover:text-white">
              My Tickets
            </Link>
            <Link to="/sell-tickets" className="hover:text-white">
              Organisers
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
