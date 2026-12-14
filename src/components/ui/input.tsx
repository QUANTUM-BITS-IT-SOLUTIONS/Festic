import * as React from 'react'
import { cn } from '@/utils/cn'

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-11 min-h-[44px] w-full rounded-xl border border-white/12 bg-[#0B0B18]/90 px-4 py-2 text-base sm:text-sm text-white placeholder:text-[#A5A3B5]/70 transition-colors focus-visible:border-[#7546FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7546FF]/30 disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        ref={ref}
        {...props}
      />
    )
  },
)
Input.displayName = 'Input'

export { Input }
