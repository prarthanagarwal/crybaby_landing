'use client'

import { useState } from 'react'
import { MOOD_PICTURES, VOLUME_PICTURES } from '@/art/pictures'
import { DayAfter } from './DayAfter'
import { Cloud, Dewy, Picture } from './Dewy'
import { StoreButtons } from './StoreButtons'

const VOLUMES = [
  { id: 'Glass', said: 'That was a glass.', level: 0.12 },
  { id: 'Pint', said: 'That was a good pint.', level: 0.2 },
  { id: 'Bucket', said: 'That was a whole bucket.', level: 0.3 },
  { id: 'Waterfall', said: 'That was a waterfall.', level: 0.42 },
  { id: 'Floods', said: 'That was a flood.', level: 0.52 },
  { id: 'Tsunami', said: 'That was a tsunami.', level: 0.62 },
] as const

const REASONS = [
  { id: 'hurtFeelings', label: 'Hurt feelings', tint: '#DCEAFB', page: 'That phone call', words: 'They said it like it was nothing.' },
  { id: 'memory', label: 'A memory', tint: '#DCEAFB', page: 'Grandpa’s jacket', words: 'It still smells like the workshop.' },
  { id: 'overwhelmed', label: 'Overwhelmed', tint: '#F4E4F8', page: 'Everything, on a Tuesday', words: 'Then the washing machine stopped too.' },
  { id: 'anxiety', label: 'Anxiety', tint: '#F4E4F8', page: 'The night before', words: 'Nothing had even happened yet.' },
  { id: 'frustration', label: 'Frustration', tint: '#FCE0DB', page: 'The printer', words: 'It was never about the printer.' },
  { id: 'happy', label: 'Happy tears', tint: '#FFF0C4', page: 'They said yes', words: 'I cried first. Then everyone did.' },
  { id: 'gratefulHeart', label: 'Grateful heart', tint: '#FFF0C4', page: 'Soup at the door', words: 'Two hours on the bus, for soup.' },
  { id: 'justBecause', label: 'Just because', tint: '#D9F1E3', page: 'No idea, honestly', words: 'It was a very normal advert.' },
] as const

/** The first three regions are one story: how much, what about, and the day after. What you pick in one shows up in the next. */
export function OneCry({ people }: { people: number | null }) {
  const [volume, setVolume] = useState<(typeof VOLUMES)[number] | null>(null)
  const [reason, setReason] = useState<(typeof REASONS)[number]>(REASONS[0])
  const level = volume?.level ?? 0
  const poured = volume ?? VOLUMES[0]

  return (
    <>
      <section className="hero" style={{ '--level': level } as React.CSSProperties}>
        <div className="sun" />
        <Cloud className="cloud cloud-a" />
        <Cloud className="cloud cloud-b" />
        <div className="wrap hero-words">
          <h1>The little book for big cries</h1>
          <p className="lead">Write down when you cry. See what it was about, and whether it got lighter.</p>
          <StoreButtons />
          {people && <p className="people"><strong>{people.toLocaleString('en-US')} people</strong> have started their notebook</p>}
        </div>
        <div className="hero-dewy">
          {volume && <svg key={volume.id} className="tear" viewBox="14 2 52 76" aria-hidden="true"><path d="M40 4C25 28 15 39 15 52a25 25 0 0 0 50 0C65 39 55 28 40 4z" fill="#3FA4DC" /></svg>}
          <Dewy state={volume ? 'soak' : 'wait'} level={level} />
        </div>
        <div className="sea">
          <div className="sea-rise">
            <svg className="wave" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
              <path d={`M0 20${'q50-24 100 0t100 0'.repeat(6)}V40H0z`} fill="currentColor" />
            </svg>
          </div>
          <fieldset className="wrap pour">
            <legend><h2>How much did you cry?</h2></legend>
            <div className="tiles tiles-six">
              {VOLUMES.map((v) => (
                <label key={v.id} className="tile">
                  <input type="radio" name="volume" checked={volume?.id === v.id} onChange={() => setVolume(v)} />
                  <span><Picture art={VOLUME_PICTURES[v.id]} />{v.id}</span>
                </label>
              ))}
            </div>
            <p className="said" role="status">{volume ? volume.said : 'Pick one. Nothing you do on this page is saved.'}</p>
          </fieldset>
        </div>
      </section>

      <section className="about">
        <div className="wrap about-grid">
          <div>
            <h2>Two questions make a page</h2>
            <p className="lead">How much, and what it was about. Add words if you have them, or leave it at that.</p>
            <fieldset>
              <legend>What was it about?</legend>
              <div className="tiles tiles-four">
                {REASONS.map((r) => (
                  <label key={r.id} className="tile" style={{ '--tint': r.tint } as React.CSSProperties}>
                    <input type="radio" name="reason" checked={reason.id === r.id} onChange={() => setReason(r)} />
                    <span><Picture art={MOOD_PICTURES[r.id]} />{r.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <p className="note">Not on the list? Give it your own name and picture. Nearly crying counts too.</p>
          </div>
          <article className="page" style={{ '--tint': reason.tint } as React.CSSProperties} aria-label="The page this makes">
            <div className="page-top">
              <Picture key={reason.id} art={MOOD_PICTURES[reason.id]} />
              <Picture key={poured.id} art={VOLUME_PICTURES[poured.id]} />
            </div>
            <div className="page-lines">
              <h3>{reason.page}</h3>
              <p>{reason.words}</p>
              <p>{poured.id}, {reason.label.toLowerCase()}</p>
            </div>
          </article>
        </div>
      </section>

      <DayAfter page={reason.page} />
    </>
  )
}
