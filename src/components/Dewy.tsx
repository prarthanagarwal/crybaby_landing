import { useId } from 'react'
import { armsOf, BODY, BOOK_CLIP, DEWY, DEWY_LIMB, DEWY_VIEWBOX, type DewyState, faceOf, legs } from '@/art/dewy'

const WAVE = `M40 0${'q15-10 30 0t30 0'.repeat(5)}V300H40z`

/** Dewy, the logbook. `level` is how full of tears it is, from 0 to 1. */
export function Dewy({ state = 'wait', level = 0, limb = DEWY_LIMB, className, children }: {
  state?: DewyState
  level?: number
  limb?: string
  className?: string
  children?: React.ReactNode
}) {
  const clip = useId()
  return (
    <svg viewBox={DEWY_VIEWBOX} className={className} aria-hidden="true">
      <g dangerouslySetInnerHTML={{ __html: legs(limb) + BODY }} />
      <clipPath id={clip}>
        <path d={BOOK_CLIP} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <path className="inner-water" d={WAVE} fill={DEWY.water} fillOpacity={0.78} style={{ transform: `translateY(${296 - level * 220}px)` }} />
      </g>
      <g dangerouslySetInnerHTML={{ __html: faceOf(state) }} />
      <g dangerouslySetInnerHTML={{ __html: armsOf(state, limb) }} />
      {children}
    </svg>
  )
}

export function Cloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 44" className={className} aria-hidden="true">
      <path fill="currentColor" d="M9 40h130a9 9 0 0 0 0-18h-26a22 22 0 0 0-43-6 17 17 0 0 0-29 6H9a9 9 0 0 0 0 18z" />
    </svg>
  )
}

/** One of the app's pictures. They are our own drawings, never text from outside. */
export function Picture({ art, className }: { art: string; className?: string }) {
  return <svg viewBox="0 0 80 78" className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />
}
