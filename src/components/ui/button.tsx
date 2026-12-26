import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7546FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080812] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'btn-sheen bg-gradient-to-r from-[#7546FF] via-[#9D4BFF] to-[#FF4FA3] text-white shadow-[0_12px_34px_-10px_rgba(117,70,255,0.72),inset_0_1px_0_rgba(255,255,255,0.24)] hover:shadow-[0_16px_40px_-10px_rgba(255,79,163,0.55),inset_0_1px_0_rgba(255,255,255,0.3)] hover:brightness-110',
        purple:
          'btn-sheen bg-[#7546FF] text-white shadow-[0_10px_28px_-8px_rgba(117,70,255,0.65),inset_0_1px_0_rgba(255,255,255,0.2)] hover:bg-[#8459FF]',
        outline:
          'glass-pill text-white hover:border-[#9A78FF]/55 hover:bg-white/[0.1] hover:shadow-[0_10px_28px_-14px_rgba(117,70,255,0.6)]',
        ghost: 'text-[#B2AFC4] hover:bg-white/[0.08] hover:text-white',
        secondary:
          'glass-pill text-white hover:bg-white/[0.11]',
        destructive:
          'bg-rose-500/15 text-rose-300 border border-rose-500/30 backdrop-blur-md hover:bg-rose-500/25',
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
