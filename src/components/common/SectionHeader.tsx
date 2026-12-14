import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/utils/cn'

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  actionLabel?: string
  actionTo?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  actionLabel,
  actionTo,
  align = 'left',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'items-center text-center md:flex-col md:items-center',
        className,
      )}
    >
      <div className="max-w-2xl space-y-2.5">
        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF4FA3]">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-2xl font-bold leading-snug tracking-normal text-white sm:text-3xl md:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="text-sm leading-relaxed text-[#A5A3B5] sm:text-base">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#D5C3FF] transition-colors hover:text-white"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  )
}
