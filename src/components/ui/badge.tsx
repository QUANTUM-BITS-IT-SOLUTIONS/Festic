import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'border-[#7546FF]/40 bg-[#7546FF]/15 text-[#D2C2FF]',
        pink: 'border-[#FF4FA3]/40 bg-[#FF4FA3]/15 text-[#FF9ECE]',
        confirmed:
          'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
        sample:
          'border-amber-400/35 bg-amber-500/10 text-amber-200',
        outline: 'border-white/15 bg-white/[0.04] text-[#A5A3B5]',
        neon: 'border-transparent bg-gradient-to-r from-[#7546FF] to-[#FF4FA3] text-white',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
