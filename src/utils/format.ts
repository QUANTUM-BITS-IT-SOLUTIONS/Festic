export function formatINR(amount: number | null | undefined, fallback = 'Pass Enquiry'): string {
  if (amount === null || amount === undefined) return fallback
  if (amount === 0) return 'Free'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatShortDate(isoDate: string): {
  month: string
  day: string
  weekday: string
} {
  const date = new Date(`${isoDate}T00:00:00`)
  return {
    month: date.toLocaleDateString('en-IN', { month: 'short' }).toUpperCase(),
    day: date.toLocaleDateString('en-IN', { day: '2-digit' }),
    weekday: date.toLocaleDateString('en-IN', { weekday: 'short' }),
  }
}
