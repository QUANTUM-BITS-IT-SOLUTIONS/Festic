import { cn } from '@/utils/cn'

interface BrandLogoProps {
  variant?: 'full' | 'mark'
  className?: string
  height?: number
}

/**
 * Renders the supplied Festic logo while strictly preserving its exact proportions.
 * Supplied full logo natural dimensions: 779 x 187 (~4.1658:1).
 * Extracted square ticket mark dimensions: 187 x 187 (1:1).
 */
export function BrandLogo({
  variant = 'full',
  className,
  height = 32,
}: BrandLogoProps) {
  if (variant === 'mark') {
    return (
      <span
        className={cn(
          'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black p-1',
          className,
        )}
      >
        <img
          src="/assets/brand/festic-mark.png"
          alt="Festic"
          style={{ width: height, height }}
          className="block select-none object-contain"
        />
      </span>
    )
  }

  const width = Math.round((height * 779) / 187)
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center overflow-hidden rounded-xl border border-white/10 bg-black px-2.5 py-1.5',
        className,
      )}
    >
      <img
        src="/assets/brand/festic-logo.png"
        alt="Festic — Your City. Your Events. Your Festic."
        style={{ width, height }}
        className="block select-none object-contain"
      />
    </span>
  )
}
