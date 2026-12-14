import { useMemo } from 'react'

interface QrCodeSvgProps {
  value: string
  size?: number
  className?: string
}

const GRID_SIZE = 25

function isFinderModule(r: number, c: number): boolean {
  const inTopLeft = r < 7 && c < 7
  const inTopRight = r < 7 && c >= GRID_SIZE - 7
  const inBottomLeft = r >= GRID_SIZE - 7 && c < 7
  return inTopLeft || inTopRight || inBottomLeft
}

function getFinderValue(r: number, c: number): boolean {
  const lr = r >= GRID_SIZE - 7 ? r - (GRID_SIZE - 7) : r
  const lc = c >= GRID_SIZE - 7 ? c - (GRID_SIZE - 7) : c
  if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true
  if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true
  return false
}

function isSeparatorModule(r: number, c: number): boolean {
  if (r === 7 && (c < 8 || c >= GRID_SIZE - 8)) return true
  if (c === 7 && (r < 8 || r >= GRID_SIZE - 8)) return true
  if (r === GRID_SIZE - 8 && c < 8) return true
  if (c === GRID_SIZE - 8 && r < 8) return true
  return false
}

function hashSeed(input: string): number {
  let h = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/**
 * Deterministic crisp vector QR visual generated from a demo ticket payload.
 */
export function QrCodeSvg({ value, size = 140, className }: QrCodeSvgProps) {
  const modules = useMemo(() => {
    const rects: Array<{ r: number; c: number }> = []
    let seed = hashSeed(value || 'FESTIC-DEMO-PASS')

    const nextBit = () => {
      seed ^= seed << 13
      seed ^= seed >>> 17
      seed ^= seed << 5
      return (seed >>> 0) % 10 > 4
    }

    for (let r = 0; r < GRID_SIZE; r += 1) {
      for (let c = 0; c < GRID_SIZE; c += 1) {
        if (isFinderModule(r, c)) {
          if (getFinderValue(r, c)) rects.push({ r, c })
          continue
        }
        if (isSeparatorModule(r, c)) continue

        // Timing patterns on row/col 6
        if (r === 6 || c === 6) {
          if ((r + c) % 2 === 0) rects.push({ r, c })
          continue
        }

        // Alignment pattern near bottom-right (16..20)
        if (r >= 16 && r <= 20 && c >= 16 && c <= 20) {
          const dr = r - 16
          const dc = c - 16
          if (dr === 0 || dr === 4 || dc === 0 || dc === 4 || (dr === 2 && dc === 2)) {
            rects.push({ r, c })
          }
          continue
        }

        if (nextBit()) rects.push({ r, c })
      }
    }
    return rects
  }, [value])

  return (
    <div
      className={className}
      aria-label={`Demo QR code for ${value}`}
      role="img"
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${GRID_SIZE + 2} ${GRID_SIZE + 2}`}
        className="rounded-xl bg-white p-1.5 shadow-inner"
      >
        <rect x={0} y={0} width={GRID_SIZE + 2} height={GRID_SIZE + 2} fill="#FFFFFF" />
        {modules.map(({ r, c }) => (
          <rect
            key={`${r}-${c}`}
            x={c + 1}
            y={r + 1}
            width={1}
            height={1}
            rx={0.18}
            fill="#080812"
          />
        ))}
      </svg>
    </div>
  )
}
