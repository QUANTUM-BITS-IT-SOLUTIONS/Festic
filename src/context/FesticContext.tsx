import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { DEFAULT_CITY_SLUG } from '@/data/cities'
import type { DemoBooking, DemoUser } from '@/types'

const STORAGE_KEYS = {
  CITY: 'festic_selected_city',
  USER: 'festic_demo_user',
  BOOKINGS: 'festic_demo_bookings',
  SAVED: 'festic_saved_events',
} as const

interface FesticContextValue {
  selectedCitySlug: string
  setSelectedCitySlug: (slug: string) => void
  demoUser: DemoUser | null
  loginDemo: (payload: { email: string; name?: string; city?: string }) => DemoUser
  registerDemo: (payload: {
    name: string
    email: string
    phone: string
    city: string
  }) => DemoUser
  updateDemoProfile: (patch: Partial<Pick<DemoUser, 'name' | 'phone' | 'city'>>) => void
  logoutDemo: () => void
  demoBookings: DemoBooking[]
  addDemoBooking: (booking: DemoBooking) => void
  removeDemoBooking: (id: string) => void
  savedEventIds: string[]
  toggleSaveEvent: (eventId: string) => void
  isEventSaved: (eventId: string) => boolean
}

export const FesticContext = createContext<FesticContextValue | null>(null)

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'FD'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function FesticProvider({ children }: { children: React.ReactNode }) {
  const [selectedCitySlug, setSelectedCitySlugState] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.CITY, DEFAULT_CITY_SLUG),
  )
  const [demoUser, setDemoUser] = useState<DemoUser | null>(() =>
    readStorage<DemoUser | null>(STORAGE_KEYS.USER, null),
  )
  const [demoBookings, setDemoBookings] = useState<DemoBooking[]>(() =>
    readStorage<DemoBooking[]>(STORAGE_KEYS.BOOKINGS, []),
  )
  const [savedEventIds, setSavedEventIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.SAVED, []),
  )

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CITY, JSON.stringify(selectedCitySlug))
  }, [selectedCitySlug])

  useEffect(() => {
    if (demoUser) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(demoUser))
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER)
    }
  }, [demoUser])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(demoBookings))
  }, [demoBookings])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(savedEventIds))
  }, [savedEventIds])

  const setSelectedCitySlug = useCallback((slug: string) => {
    setSelectedCitySlugState(slug)
  }, [])

  const loginDemo = useCallback(
    ({ email, name, city }: { email: string; name?: string; city?: string }): DemoUser => {
      const displayName =
        name?.trim() ||
        email
          .split('@')[0]
          .replace(/[._-]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase())
      const user: DemoUser = {
        id: `demo-usr-${Date.now().toString(36)}`,
        name: displayName,
        email: email.trim().toLowerCase(),
        phone: '',
        city: city || 'Alwar',
        avatarInitials: getInitials(displayName),
        joinedAt: new Date().toISOString(),
        isDemo: true,
      }
      setDemoUser(user)
      return user
    },
    [],
  )

  const registerDemo = useCallback(
    ({
      name,
      email,
      phone,
      city,
    }: {
      name: string
      email: string
      phone: string
      city: string
    }): DemoUser => {
      const user: DemoUser = {
        id: `demo-usr-${Date.now().toString(36)}`,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        city,
        avatarInitials: getInitials(name),
        joinedAt: new Date().toISOString(),
        isDemo: true,
      }
      setDemoUser(user)
      return user
    },
    [],
  )

  const updateDemoProfile = useCallback(
    (patch: Partial<Pick<DemoUser, 'name' | 'phone' | 'city'>>) => {
      setDemoUser((prev) => {
        if (!prev) return prev
        const nextName = patch.name !== undefined ? patch.name : prev.name
        return {
          ...prev,
          ...patch,
          avatarInitials: getInitials(nextName),
        }
      })
    },
    [],
  )

  const logoutDemo = useCallback(() => {
    setDemoUser(null)
  }, [])

  const addDemoBooking = useCallback((booking: DemoBooking) => {
    setDemoBookings((prev) => [booking, ...prev])
  }, [])

  const removeDemoBooking = useCallback((id: string) => {
    setDemoBookings((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const toggleSaveEvent = useCallback((eventId: string) => {
    setSavedEventIds((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId],
    )
  }, [])

  const isEventSaved = useCallback(
    (eventId: string) => savedEventIds.includes(eventId),
    [savedEventIds],
  )

  const value = useMemo<FesticContextValue>(
    () => ({
      selectedCitySlug,
      setSelectedCitySlug,
      demoUser,
      loginDemo,
      registerDemo,
      updateDemoProfile,
      logoutDemo,
      demoBookings,
      addDemoBooking,
      removeDemoBooking,
      savedEventIds,
      toggleSaveEvent,
      isEventSaved,
    }),
    [
      selectedCitySlug,
      setSelectedCitySlug,
      demoUser,
      loginDemo,
      registerDemo,
      updateDemoProfile,
      logoutDemo,
      demoBookings,
      addDemoBooking,
      removeDemoBooking,
      savedEventIds,
      toggleSaveEvent,
      isEventSaved,
    ],
  )

  return <FesticContext.Provider value={value}>{children}</FesticContext.Provider>
}
