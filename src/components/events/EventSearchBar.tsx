import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, MapPin, Search, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CATEGORIES } from '@/data/categories'
import { CITIES } from '@/data/cities'
import { useFestic } from '@/hooks/useFestic'
import { cn } from '@/utils/cn'

interface EventSearchBarProps {
  className?: string
  compact?: boolean
}

export function EventSearchBar({ className, compact = false }: EventSearchBarProps) {
  const navigate = useNavigate()
  const { selectedCitySlug, setSelectedCitySlug } = useFestic()
  const [query, setQuery] = useState('')
  const [city, setCity] = useState(selectedCitySlug)
  const [category, setCategory] = useState('all')
  const [dateWindow, setDateWindow] = useState('all')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (city !== 'all') {
      setSelectedCitySlug(city)
    }
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (city && city !== 'all') params.set('city', city)
    if (category && category !== 'all') params.set('category', category)
    if (dateWindow && dateWindow !== 'all') params.set('date', dateWindow)
    navigate(`/events?${params.toString()}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'glass-card rounded-2xl p-2.5 sm:p-3',
        className,
      )}
    >
      <div
        className={cn(
          'grid gap-2',
          compact
            ? 'grid-cols-1 md:grid-cols-[1.4fr_1fr_auto]'
            : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.6fr_0.95fr_1fr_0.95fr_auto]',
        )}
      >
        <div
          className={cn(
            'relative flex items-center',
            !compact && 'col-span-2 sm:col-span-3 lg:col-span-1',
          )}
        >
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A5A3B5]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events, venues, or organisers..."
            className="h-11 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#080812]/55 pl-10 pr-4 text-base text-white backdrop-blur-md placeholder:text-[#A5A3B5]/70 transition-all focus:border-[#7546FF] focus:bg-[#080812]/75 focus:shadow-[0_0_0_3px_rgba(117,70,255,0.22)] focus:outline-none sm:h-12 sm:text-sm"
          />
        </div>

        <Select value={city} onValueChange={setCity}>
          <SelectTrigger className="h-12 border-white/10 bg-[#080812]/80">
            <div className="flex items-center gap-2 truncate">
              <MapPin className="h-4 w-4 shrink-0 text-[#FF4FA3]" />
              <SelectValue placeholder="Select City" />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Cities</SelectItem>
            {CITIES.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                {c.name}, {c.state}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {!compact && (
          <>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="h-12 border-white/10 bg-[#080812]/80">
                <div className="flex items-center gap-2 truncate">
                  <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#7546FF]" />
                  <SelectValue placeholder="Category" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {CATEGORIES.map((cat) => (
                  <SelectItem key={cat.slug} value={cat.name}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={dateWindow} onValueChange={setDateWindow}>
              <SelectTrigger className="col-span-2 h-11 sm:col-span-1 sm:h-12 border-white/10 bg-[#080812]/80">
                <div className="flex items-center gap-2 truncate">
                  <Calendar className="h-4 w-4 shrink-0 text-[#A5A3B5]" />
                  <SelectValue placeholder="When" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any Date</SelectItem>
                <SelectItem value="december">December 2026</SelectItem>
                <SelectItem value="nye">New Year’s Eve (31 Dec)</SelectItem>
              </SelectContent>
            </Select>
          </>
        )}

        <Button
          type="submit"
          size="lg"
          className={cn(
            'h-11 w-full px-6 sm:h-12 lg:w-auto',
            !compact && 'col-span-2 sm:col-span-3 lg:col-span-1',
          )}
        >
          Explore Events
        </Button>
      </div>
    </form>
  )
}
