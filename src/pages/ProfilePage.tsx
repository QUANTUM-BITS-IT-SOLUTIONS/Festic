import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Check,
  Heart,
  LogOut,
  MapPin,
  ShieldAlert,
  Ticket,
  User,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CITIES } from '@/data/cities'
import { useFestic } from '@/hooks/useFestic'

export function ProfilePage() {
  const navigate = useNavigate()
  const {
    demoUser,
    updateDemoProfile,
    logoutDemo,
    demoBookings,
    savedEventIds,
  } = useFestic()

  const [name, setName] = useState(demoUser?.name ?? '')
  const [phone, setPhone] = useState(demoUser?.phone ?? '')
  const [city, setCity] = useState(demoUser?.city ?? 'Alwar')
  const [savedNotice, setSavedNotice] = useState(false)

  if (!demoUser) {
    return (
      <div className="container max-w-xl py-20 text-center space-y-5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#101020]">
          <User className="h-8 w-8 text-[#7546FF]" />
        </div>
        <Badge variant="pink">Demo Profile</Badge>
        <h1 className="font-display text-3xl font-extrabold text-white">
          Sign in to View Your Demo Profile
        </h1>
        <p className="text-sm text-[#A5A3B5]">
          No backend account required—start a local browser demo session to
          customize your profile and manage demo passes.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button size="lg" asChild>
            <Link to="/login">Demo Login</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/register">Create Demo Account</Link>
          </Button>
        </div>
      </div>
    )
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    updateDemoProfile({ name: name.trim(), phone: phone.trim(), city })
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 2200)
  }

  return (
    <div className="container max-w-4xl space-y-6 py-6 sm:space-y-8 sm:py-14">
      <div className="flex flex-col gap-4 rounded-2xl border border-white/12 bg-gradient-to-r from-[#14142B] via-[#101020] to-[#1E1028] p-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:rounded-3xl sm:p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7546FF] to-[#FF4FA3] font-display text-2xl font-extrabold text-white shadow-neon-purple">
            {demoUser.avatarInitials}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                {demoUser.name}
              </h1>
              <Badge variant="pink">Demo User</Badge>
            </div>
            <p className="text-sm text-[#A5A3B5]">{demoUser.email}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#D5C3FF]">
              <MapPin className="h-3.5 w-3.5 text-[#FF4FA3]" />
              {demoUser.city}
            </p>
          </div>
        </div>

        <Button
          variant="destructive"
          size="sm"
          className="w-full sm:w-auto"
          onClick={() => {
            logoutDemo()
            navigate('/')
          }}
        >
          <LogOut className="h-4 w-4" />
          End Demo Session
        </Button>
      </div>

      {/* Demo Info */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/10 p-4 text-xs sm:text-sm text-amber-100">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
        <span>
          This demo profile lives solely inside your browser’s{' '}
          <code>localStorage</code>. Clearing browser data resets your session.
        </span>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          to="/my-tickets"
          className="rounded-2xl border border-white/10 bg-[#101020] p-5 glass-panel-hover"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#A5A3B5]">Demo Passes</span>
            <Ticket className="h-5 w-5 text-[#FF4FA3]" />
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-white">
            {demoBookings.length}
          </p>
          <p className="mt-1 text-xs text-[#D5C3FF]">Open My Demo Tickets →</p>
        </Link>

        <Link
          to="/my-tickets"
          className="rounded-2xl border border-white/10 bg-[#101020] p-5 glass-panel-hover"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#A5A3B5]">Saved Events</span>
            <Heart className="h-5 w-5 text-[#7546FF]" />
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-white">
            {savedEventIds.length}
          </p>
          <p className="mt-1 text-xs text-[#D5C3FF]">View bookmarked events →</p>
        </Link>
      </div>

      {/* Edit Form */}
      <form
        onSubmit={handleSave}
        className="space-y-5 rounded-2xl border border-white/10 bg-[#101020]/90 p-5 sm:rounded-3xl sm:p-8"
      >
        <h2 className="font-display text-xl font-bold text-white">
          Edit Demo Profile Details
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="prof-name">Display Name</Label>
            <Input
              id="prof-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="prof-phone">Mobile Number</Label>
            <Input
              id="prof-phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label>Preferred City</Label>
            <Select value={city} onValueChange={setCity}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CITIES.filter((c) => c.active).map((c) => (
                  <SelectItem key={c.slug} value={c.name}>
                    {c.name}, {c.state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button type="submit" className="w-full sm:w-auto">Save Changes</Button>
          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
              <Check className="h-4 w-4" />
              Saved locally!
            </span>
          )}
        </div>
      </form>
    </div>
  )
}
