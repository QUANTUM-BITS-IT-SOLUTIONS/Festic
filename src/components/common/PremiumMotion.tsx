import { useRef, useState, type ReactNode, type MouseEvent } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion'
import { cn } from '@/utils/cn'

/**
 * Ultra-thin neon spring-smoothed reading progress bar fixed at viewport top.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#7546FF] via-[#C084FC] to-[#FF4FA3] shadow-[0_0_16px_rgba(255,79,163,0.75)]"
    />
  )
}

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  contentClassName?: string
  spotlightColor?: string
}

/**
 * Frosted glass container with a dynamic cursor-tracking radial spotlight glow.
 */
export function SpotlightCard({
  children,
  className,
  contentClassName,
  spotlightColor = 'rgba(139, 92, 246, 0.22)',
}: SpotlightCardProps) {
  const mouseX = useMotionValue(-300)
  const mouseY = useMotionValue(-300)
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, rgba(255, 79, 163, 0.08) 40%, transparent 72%)`

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn('relative overflow-hidden', className)}
    >
      <motion.div
        aria-hidden="true"
        style={{ background }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none absolute inset-0 z-[1]"
      />
      <div className={cn('relative z-[2]', contentClassName)}>{children}</div>
    </div>
  )
}

interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
}

/**
 * Spring-physics 3D perspective tilt wrapper with moving glossy specular glare.
 */
export function TiltCard({ children, className, maxTilt = 7 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(50)
  const [hovered, setHovered] = useState(false)

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 })
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 })
  const glareBg = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.22), transparent 65%)`

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rawRotateY.set((px - 0.5) * (maxTilt * 2))
    rawRotateX.set((0.5 - py) * (maxTilt * 2))
    glareX.set(px * 100)
    glareY.set(py * 100)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  return (
    <div style={{ perspective: 1100 }} className={cn('relative', className)}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full w-full"
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-screen"
        />
      </motion.div>
    </div>
  )
}

interface EventMarqueeProps {
  items: string[]
  className?: string
}

/**
 * Seamless infinite horizontal ticker that pauses smoothly on hover.
 */
export function EventMarquee({ items, className }: EventMarqueeProps) {
  const repeated = [...items, ...items]

  return (
    <div
      className={cn(
        'group/marquee relative overflow-hidden border-y border-white/[0.08] bg-white/[0.025] py-3.5 backdrop-blur-xl',
        className,
      )}
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#080812] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#080812] to-transparent sm:w-28"
      />

      <div className="animate-marquee items-center gap-8 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D8D4EB] sm:text-xs"
          >
            <span>{item}</span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#7546FF] to-[#FF4FA3] shadow-[0_0_10px_rgba(255,79,163,0.8)]"
            />
          </span>
        ))}
      </div>
    </div>
  )
}

interface AsymmetricDividerProps {
  variant?: 'slant-left' | 'slant-right' | 'stepped' | 'chevron-offset'
  fillColor?: string
  flip?: boolean
  glowLine?: boolean
  className?: string
}

const DIVIDER_PATHS: Record<
  NonNullable<AsymmetricDividerProps['variant']>,
  { area: string; line: string }
> = {
  'slant-left': {
    area: 'M0,12 L1440,68 L1440,80 L0,80 Z',
    line: 'M0,12 L1440,68',
  },
  'slant-right': {
    area: 'M0,68 L1440,12 L1440,80 L0,80 Z',
    line: 'M0,68 L1440,12',
  },
  stepped: {
    area: 'M0,58 L460,58 L540,18 L1440,18 L1440,80 L0,80 Z',
    line: 'M0,58 L460,58 L540,18 L1440,18',
  },
  'chevron-offset': {
    area: 'M0,64 L920,10 L1440,56 L1440,80 L0,80 Z',
    line: 'M0,64 L920,10 L1440,56',
  },
}

/**
 * Razor-sharp SVG asymmetric section join with a luminous gradient seam.
 */
export function AsymmetricDivider({
  variant = 'slant-right',
  fillColor = '#0B0A19',
  flip = false,
  glowLine = true,
  className,
}: AsymmetricDividerProps) {
  const { area, line } = DIVIDER_PATHS[variant]
  const gradId = `seam-${variant}-${flip ? 'f' : 'n'}`

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative w-full overflow-hidden leading-none select-none',
        flip && 'rotate-180',
        className,
      )}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-14 lg:h-16"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(117, 70, 255, 0.05)" />
            <stop offset="35%" stopColor="rgba(117, 70, 255, 0.65)" />
            <stop offset="68%" stopColor="rgba(255, 79, 163, 0.65)" />
            <stop offset="100%" stopColor="rgba(255, 79, 163, 0.05)" />
          </linearGradient>
        </defs>
        <path d={area} fill={fillColor} />
        {glowLine && (
          <path
            d={line}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
    </div>
  )
}
