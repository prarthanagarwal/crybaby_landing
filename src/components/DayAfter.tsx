'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ARMS, BODY, BOOK_CLIP, DEWY, DEWY_LIMB, DEWY_VIEWBOX, legs } from '@/art/dewy'
import { mix, ramp } from './ramp'
import { Cloud } from './Dewy'

const LABELS = ['Still low', 'Somewhat heavy', 'Meh', 'Lighter', 'Relieved']
const RAIN = [4, 11, 19, 27, 34, 42, 51, 58, 66, 73, 81, 88, 95]

const LESS_MOTION = '(prefers-reduced-motion: reduce)'
const useStill = () => useSyncExternalStore(
  (changed) => { const m = matchMedia(LESS_MOTION); m.addEventListener('change', changed); return () => m.removeEventListener('change', changed) },
  () => matchMedia(LESS_MOTION).matches,
  () => false,
)

/** Follows a number a little behind, so a jump on the slider still looks like weather changing. */
function useEased(target: number, still: boolean) {
  const [value, setValue] = useState(target)
  const now = useRef(target)
  useEffect(() => {
    if (still) return
    let frame = 0
    let last = performance.now()
    const tick = (time: number) => {
      const gap = target - now.current
      now.current = Math.abs(gap) < 0.004 ? target : now.current + gap * (1 - Math.exp((last - time) / 90))
      last = time
      setValue(now.current)
      if (now.current !== target) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, still])
  return still ? target : value
}

/** Ported from the app's MoodScene: every part of Dewy follows the one number. */
function MoodDewy({ mood }: { mood: number }) {
  const lift = ramp(mood, [1, 2, 3], [0, 3, 8])
  const half = ramp(mood, [1, 2, 3, 4, 5], [24, 17, 14, 21, 27])
  const y = ramp(mood, [1, 2, 3, 4, 5], [219, 212, 205, 200, 197])
  const top = ramp(mood, [1, 2, 3, 4, 5], [176, 201, 205, 217, 203])
  const bottom = ramp(mood, [1, 2, 3, 4, 5], [219, 201, 205, 217, 247])
  const glad = ramp(mood, [4.1, 4.4], [0, 1])
  const eye = ramp(mood, [1, 2, 3], [7, 9, 10.5])
  const arm = (side: 0 | 1) => ARMS.hug[side].map((_, i) => ramp(mood, [1, 3, 4, 5], [ARMS.hug[side][i], ARMS.rest[side][i], side ? ARMS.wave[1][i] : ARMS.rest[0][i], ARMS.cheer[side][i]]))
  return (
    <svg viewBox={DEWY_VIEWBOX} aria-hidden="true" style={{ transform: `rotate(${ramp(mood, [1, 3, 5], [-4, 0, 1.5])}deg) scaleY(${ramp(mood, [1, 3, 5], [0.94, 1, 1.02])})` }}>
      <g dangerouslySetInnerHTML={{ __html: legs(DEWY_LIMB) + BODY }} />
      <clipPath id="day-after-book"><path d={BOOK_CLIP} /></clipPath>
      <g clipPath="url(#day-after-book)" opacity={ramp(mood, [1, 1.7, 2.4], [1, 0.9, 0])}>
        <path className="cry" d="M146 182q-10 14 0 20q10-6 0-20z" fill={DEWY.tear} />
        <path className="cry cry-late" d="M222 182q-10 14 0 20q10-6 0-20z" fill={DEWY.tear} />
      </g>
      {[126, 244].map((x) => <ellipse key={x} cx={x} cy={196} rx={13} ry={8} fill={DEWY.blush} opacity={ramp(mood, [1, 3, 5], [0.45, 0.2, 0.8])} />)}
      <g opacity={1 - glad} fill={DEWY.ink}>
        {[148, 220].map((x) => <g key={x}><ellipse className="blink" cx={x} cy={170} rx={8} ry={eye} /><circle cx={x + 3} cy={166} r={3} fill="#fff" /></g>)}
      </g>
      <g fill="none" stroke={DEWY.ink} strokeWidth={6.5} strokeLinecap="round">
        <path d="M133 174q15-15 30 0M205 174q15-15 30 0" opacity={glad} />
        <path d={`M130 ${150 + lift}Q142 ${136 + lift} 160 ${133 - lift / 2}M238 ${150 + lift}Q226 ${136 + lift} 208 ${133 - lift / 2}`} opacity={ramp(mood, [2, 2.9], [1, 0])} />
      </g>
      <path d={`M${184 - half} ${y}Q184 ${top} ${184 + half} ${y}Q184 ${bottom} ${184 - half} ${y}z`} fill={DEWY.mouth} stroke={DEWY.ink} strokeWidth={5.5} strokeLinejoin="round" />
      {([0, 1] as const).map((side) => {
        const [x, y0, a, b, c, d, hx, hy] = arm(side)
        return <g key={side}><path d={`M${x} ${y0}C${a} ${b} ${c} ${d} ${hx} ${hy}`} fill="none" stroke={DEWY_LIMB} strokeWidth={13} strokeLinecap="round" /><circle cx={hx} cy={hy} r={11} fill={DEWY_LIMB} /></g>
      })}
    </svg>
  )
}

export function DayAfter({ page }: { page: string }) {
  const [target, setTarget] = useState(1)
  const still = useStill()
  const mood = useEased(target, still)
  const step = Math.min(5, Math.max(1, Math.round(target)))
  const cloud = mix(mood, [1, 3, 5], ['#6F8E9E', '#FFE3D8', '#FFFFFF'])
  const settle = () => setTarget((now) => Math.round(now))

  return (
    <section className="after" style={{ backgroundColor: mix(mood, [1, 2, 3, 4, 5], ['#8FB0C1', '#AFC3CC', '#FFC8B2', '#FFC27E', '#FFD056']) }}>
      <div className="after-sky" aria-hidden="true">
        <div className="after-sun" style={{ transform: `translateY(${ramp(mood, [1, 3, 5], [115, 40, 0])}%)` }} />
        <div style={{ color: cloud, transform: `translateX(${ramp(mood, [1, 3, 5], [4, 0, -5])}vw)` }}><Cloud className="cloud after-cloud-a" /></div>
        <div style={{ color: cloud, transform: `translateX(${ramp(mood, [1, 3, 5], [-4, 0, 5])}vw)` }}><Cloud className="cloud after-cloud-b" /></div>
        <div className="rain" style={{ opacity: ramp(mood, [1, 2, 2.7], [0.95, 0.6, 0]) }}>
          {RAIN.map((left, i) => <i key={left} style={{ left: `${left}%`, animationDelay: `${-((i * 0.37) % 1) * 1.2}s` }} />)}
        </div>
      </div>
      <div className="wrap after-scene">
        <div className="after-words">
          <h2>How is it the day after?</h2>
          <p className="lead">I can ask you in the morning. Slide to how it feels now, or ignore me. You never have to answer.</p>
        </div>
        <div className="after-dewy"><MoodDewy mood={mood} /></div>
      </div>
      <div className="after-sheet">
        <div className="wrap">
          <label htmlFor="after">How does “{page}” feel now?</label>
          <output htmlFor="after">{LABELS[step - 1]}</output>
          <div className="slider" style={{ '--at': (mood - 1) / 4 } as React.CSSProperties}>
            <input
              id="after" type="range" min={1} max={5} step={0.01} value={target} aria-valuetext={LABELS[step - 1]}
              onChange={(e) => setTarget(Number(e.target.value))}
              onPointerUp={settle} onPointerCancel={settle} onBlur={settle}
              onKeyDown={(e) => {
                const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]
                if (!by) return
                e.preventDefault()
                setTarget(Math.min(5, Math.max(1, step + by)))
              }}
            />
            <div className="slider-track" aria-hidden="true"><div className="slider-fill" />{LABELS.map((label, i) => <i key={label} style={{ left: `calc(21px + ${i / 4} * (100% - 48px))` }} />)}</div>
            <div className="slider-thumb" aria-hidden="true" />
          </div>
          <div className="slider-ends" aria-hidden="true"><span>Still low</span><span>Relieved</span></div>
        </div>
      </div>
    </section>
  )
}
