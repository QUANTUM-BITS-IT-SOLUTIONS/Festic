import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin} from 'lucide-react'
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
<<<<<<< HEAD

          {/* Active Event Helpdesks */}
          <div className="col-span-2 space-y-4 lg:col-span-1">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Event Helpdesks
            </h4>
            <div className="space-y-3 text-sm text-[#A5A3B5]">
              {EVENTS.filter((e) => e.contactNumbers?.length).map((event) => (
                <div key={event.id} className="space-y-1">
                  <Link
                    to={`/events/${event.slug}`}
                    className="block text-xs font-semibold text-white hover:text-[#D9C7FF]"
                  >
                    {event.name}
                  </Link>
                  <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#7546FF]" />
                    {event.contactNumbers!.map((num, idx) => (
                      <span key={num} className="inline-flex items-center gap-1.5">
                        <a href={`tel:${num}`} className="hover:text-white">
                          {num}
                        </a>
                        {idx < event.contactNumbers!.length - 1 && <span>/</span>}
                      </span>
                    ))}
                  </p>
                  <p className="text-[11px] leading-relaxed text-[#A5A3B5]/85">
                    {event.displayDate} • {event.time}
                  </p>
                  <p className="text-[11px] leading-relaxed text-[#A5A3B5]/80">
                    {event.onlineScannerOnly
                      ? 'Guest list & online scanner entry'
                      : event.offlineCounters && event.offlineCounters.length > 0
                        ? `Counters: ${event.offlineCounters.map((c) => c.name).join(' & ')}`
                        : event.venue}
                  </p>
                  {event.date === '2026-12-25' && (
                    <Link
                      to={`/events/${event.slug}#enquiry-form`}
                      className="inline-flex items-center gap-1 pt-0.5 text-[11px] font-semibold text-[#FF9ECE] transition-colors hover:text-white"
                    >
                      Send Enquiry <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
=======
         
>>>>>>> 4f6a6177a573712129a5629c1e7745192a80e726
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A5A3B5] sm:flex-row">
          <p>© {new Date().getFullYear()} Festic. Crafted for Your City.</p>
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
  )
}
