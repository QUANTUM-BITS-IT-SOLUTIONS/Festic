import { motion } from 'framer-motion'
import { Shirt } from 'lucide-react'
import type { FesticEvent } from '@/types'
import { cn } from '@/utils/cn'

const FEATURE_ACCENTS = [
  { card: 'from-[#7546FF]/15 border-[#7546FF]/25', label: 'text-[#C7B3FF]' },
  { card: 'from-[#FF4FA3]/15 border-[#FF4FA3]/25', label: 'text-[#FF9ECE]' },
  { card: 'from-[#38BDF8]/12 border-[#38BDF8]/25', label: 'text-[#93DBFC]' },
  { card: 'from-emerald-500/12 border-emerald-500/25', label: 'text-emerald-300' },
  { card: 'from-amber-500/12 border-amber-500/25', label: 'text-amber-200' },
  { card: 'from-[#A855F7]/15 border-[#A855F7]/25', label: 'text-[#DFB8FF]' },
] as const

export function hasRedBlackWhitePalette(dressCode?: string): boolean {
  if (!dressCode) return false
  return /red/i.test(dressCode) && /black/i.test(dressCode) && /white/i.test(dressCode)
}

export function formatDressCodeValue(dressCode: string): string {
  return dressCode.replace(/^dress\s*code:\s*/i, '')
}

interface DressCodeSwatchesProps {
  size?: 'sm' | 'md'
  borderClassName?: string
}

export function DressCodeSwatches({
  size = 'md',
  borderClassName = 'border-[#0D0D1B]',
}: DressCodeSwatchesProps) {
  const dotSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-7 w-7'
  const overlap = size === 'sm' ? '-space-x-1' : '-space-x-1.5'

  return (
    <span
      className={cn('inline-flex shrink-0 items-center', overlap)}
      aria-label="Color palette: Red, Black, White"
    >
      <span
        title="Red"
        className={cn(
          'rounded-full bg-[#E11D48] shadow-sm ring-1 ring-white/20',
          size === 'sm' ? 'border' : 'border-2',
          borderClassName,
          dotSize,
        )}
      />
      <span
        title="Black"
        className={cn(
          'rounded-full bg-[#111116] shadow-sm ring-1 ring-white/30',
          size === 'sm' ? 'border' : 'border-2',
          borderClassName,
          dotSize,
        )}
      />
      <span
        title="White"
        className={cn(
          'rounded-full bg-[#F8FAFC] shadow-sm ring-1 ring-white/30',
          size === 'sm' ? 'border' : 'border-2',
          borderClassName,
          dotSize,
        )}
      />
    </span>
  )
}

interface EventAboutContentProps {
  event: FesticEvent
  compact?: boolean
}

export function EventAboutContent({ event, compact = false }: EventAboutContentProps) {
  return (
    <div className={cn(compact ? 'space-y-3.5' : 'space-y-5')}>
      {/* Punchy Editorial Lead (no wall of text) */}
      <div
        className={cn(
          'relative rounded-2xl border border-white/[0.08] bg-white/[0.025] pr-4',
          compact ? 'py-3 pl-4' : 'py-3.5 pl-5 sm:py-4',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'absolute w-[3px] rounded-full bg-gradient-to-b from-[#7546FF] via-[#B44CFF] to-[#FF4FA3]',
            compact ? 'inset-y-2.5 left-1.5' : 'inset-y-3 left-2',
          )}
        />
        <p
          className={cn(
            'font-display font-medium leading-relaxed text-[#F1EFFA]',
            compact ? 'text-sm' : 'text-[15px] sm:text-base',
          )}
        >
          {event.aboutIntro || event.tagline}
        </p>
      </div>

      {/* Creative Bento Grid */}
      {event.aboutFeatures && event.aboutFeatures.length > 0 && (
        <div className={cn('grid grid-cols-2 sm:grid-cols-3', compact ? 'gap-2' : 'gap-2.5 sm:gap-3')}>
          {event.aboutFeatures.map((item, idx) => {
            const accent = FEATURE_ACCENTS[idx % FEATURE_ACCENTS.length]
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  'group flex flex-col justify-between rounded-2xl border bg-gradient-to-br to-[#0B0B1B]/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl transition-colors duration-300',
                  compact ? 'p-3' : 'p-3.5 sm:p-4',
                  accent.card,
                )}
              >
                <span
                  className={cn(
                    'text-[10px] font-semibold uppercase tracking-[0.14em]',
                    accent.label,
                  )}
                >
                  {item.label}
                </span>
                <p
                  className={cn(
                    'mt-1 font-display font-bold leading-snug text-white',
                    compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-[15px]',
                  )}
                >
                  {item.value}
                </p>
                {item.note && (
                  <p className={cn('mt-0.5 leading-snug text-[#A5A3B5]', compact ? 'text-[10px]' : 'text-[11px]')}>
                    {item.note}
                  </p>
                )}
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Dress Code Spotlight */}
      {event.dressCode && (
        <div
          className={cn(
            'flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#FF4FA3]/30 bg-gradient-to-r from-[#FF4FA3]/12 via-[#181026] to-[#7546FF]/12',
            compact ? 'px-3.5 py-3' : 'p-4',
          )}
        >
          <div className="flex items-center gap-3">
            <div
              className={cn(
                'flex shrink-0 items-center justify-center rounded-xl border border-[#FF4FA3]/35 bg-[#0B0B18]/80',
                compact ? 'h-8 w-8' : 'h-10 w-10',
              )}
            >
              <Shirt className={cn('text-[#FF8DC6]', compact ? 'h-4 w-4' : 'h-5 w-5')} />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF9ECE]">
                Dress Code
              </p>
              <p
                className={cn(
                  'mt-0.5 font-display font-bold text-white',
                  compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base',
                )}
              >
                {formatDressCodeValue(event.dressCode)}
              </p>
            </div>
          </div>
          {hasRedBlackWhitePalette(event.dressCode) && (
            <DressCodeSwatches size={compact ? 'sm' : 'md'} />
          )}
        </div>
      )}
    </div>
  )
}
