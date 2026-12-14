import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7546FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080812] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-gradient-to-r from-[#7546FF] to-[#FF4FA3] text-white shadow-[0_10px_30px_-8px_rgba(117,70,255,0.65)] hover:brightness-110 active:scale-[0.99]',
        purple:
          'bg-[#7546FF] text-white shadow-[0_8px_24px_-6px_rgba(117,70,255,0.6)] hover:bg-[#8459FF]',
        outline:
          'border border-white/15 bg-white/[0.03] text-white hover:border-[#7546FF]/60 hover:bg-white/[0.07]',
        ghost: 'text-[#A5A3B5] hover:bg-white/[0.06] hover:text-white',
        secondary:
          'bg-[#16162B] text-white border border-white/10 hover:bg-[#1E1E38]',
        destructive:
          'bg-rose-500/15 text-rose-300 border border-rose-500/30 hover:bg-rose-500/25',
      },
      size: {
        default: 'h-11 px-5 py-2.5',
        sm: 'h-9 rounded-lg px-3.5 text-xs',
        lg: 'h-12 rounded-xl px-7 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
