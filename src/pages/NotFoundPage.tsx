import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="container flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-6xl font-extrabold text-neon-gradient">404</p>
      <h1 className="mt-3 font-display text-3xl font-bold text-white">
        This Stage Is Dark
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#A5A3B5]">
        The page you’re looking for doesn’t exist. Head back to explore Alwar’s
        upcoming nights and live events.
      </p>
      <div className="mt-6 flex gap-3">
        <Button asChild>
          <Link to="/">Back to Home</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/events">Discover Events</Link>
        </Button>
      </div>
    </div>
  )
}
