import Image from 'next/image'
import { Dewy } from '@/components/Dewy'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { OneCry } from '@/components/OneCry'
import { StoreButtons } from '@/components/StoreButtons'
import { APP_STORE, PLAY_STORE, SITE, SUMMARY } from '@/site'

const QUESTIONS = [
  ['What does it cost?', 'Nothing. There is nothing to buy in the app, and there are no ads.'],
  ['Is this therapy?', 'No. It is a notebook. It can help you notice things, and it keeps a way to reach real help close by. It isn’t medical care and doesn’t replace it.'],
  ['Do happy tears count?', 'Yes, and so does nearly crying. Happy tears and a grateful heart are both on the list.'],
  ['I had the old version. Is everything still there?', 'Your pages are, and so are the badges you had. Only the app around them is new.'],
  ['Which languages does it speak?', 'English, German, Spanish, French, Hindi, Italian, Portuguese and Russian.'],
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'CryBaby',
  url: SITE,
  description: SUMMARY,
  operatingSystem: 'iOS, Android',
  applicationCategory: 'LifestyleApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: 'Prarthan Agarwal', url: 'https://prarthanagarwal.com' },
  installUrl: [APP_STORE, PLAY_STORE],
}

/** How many accounts the app has, refreshed every hour. Without an answer the page leaves the line out. */
async function countPeople(): Promise<number | null> {
  try {
    const answer = await fetch(`${process.env.SUPABASE_URL}/rest/v1/rpc/people`, {
      headers: { apikey: process.env.SUPABASE_ANON_KEY ?? '' },
      next: { revalidate: 3600 },
    })
    const people = answer.ok ? await answer.json() : null
    if (Number.isInteger(people)) return people
    console.error('Could not count people:', answer.status)
  } catch (error) {
    console.error('Could not count people:', error)
  }
  return null
}

export default async function Home() {
  const people = await countPeople()
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="main">
        <OneCry people={people} />

        <section className="back">
          <div className="wrap back-grid">
            <div>
              <h2>See what keeps coming back</h2>
              <p className="lead">Every day becomes the picture of what it was about. After a few pages you see what returns, when it comes, and which ones get lighter overnight.</p>
            </div>
            <div className="phones">
              <Image src="/screens/journal.webp" width={780} height={1695} sizes="(max-width: 800px) 46vw, 300px" alt="Look back: a calendar for December where each written day shows a small picture, such as a broken heart or a sunflower." />
              <Image src="/screens/stats.webp" width={780} height={1695} sizes="(max-width: 800px) 46vw, 300px" alt="Patterns: hurt feelings came up most often this month, and mostly at night." />
            </div>
          </div>
        </section>

        <section className="badges">
          <div className="wrap">
            <h2>50 badges, none for crying more</h2>
            <p className="lead">They wake up for writing, for looking back and for being kind to yourself. There is no streak to lose.</p>
            <div className="badge-wall" role="img" aria-label="All 50 badges: small stitched stickers with faces, such as a rainbow, a mended heart and a plant in a pot.">
              <div className="asleep" />
              <div className="awake" />
            </div>
          </div>
        </section>

        <section className="hard">
          <div className="wrap hard-grid">
            <div className="breathe">
              <div className="ring" /><div className="ring" /><div className="ring" />
              <Dewy state="calm" limb="#3F8AAB" />
              <p className="breathe-words"><span>Breathe in</span><span>And out</span></p>
            </div>
            <div>
              <h2>For the hard moments</h2>
              <p className="lead">Breathe with me for a minute. Or call the one person you chose, who is one tap away. That name stays on your phone.</p>
              <p>The app lists helplines in 16 countries. You don’t need the app for that, though.</p>
              <a className="button button-night" href="https://findahelpline.com">Find a helpline now</a>
            </div>
          </div>
        </section>

        <section className="yours">
          <div className="wrap yours-grid">
            <div>
              <h2>It stays your notebook</h2>
              <ul>
                <li><strong>Lock it</strong> with your face, your finger or a code.</li>
                <li><strong>Take a copy</strong> of your pages whenever you like.</li>
                <li><strong>Write without a signal.</strong> It is saved when you’re back.</li>
                <li><strong>Delete a page,</strong> or everything, right in the app.</li>
                <li><strong>No ads, no selling,</strong> no tracking across other apps.</li>
              </ul>
              <p><a href="/privacy">What we keep, in plain words</a></p>
            </div>
            <Dewy state="proud" className="yours-dewy">
              <g transform="translate(28 50) scale(.85)">
                <path d="M164 236v-14a20 20 0 0 1 40 0v14" fill="none" stroke="#5B7F90" strokeWidth="11" />
                <rect x="150" y="234" width="68" height="54" rx="9" fill="#F2B32E" />
                <path d="M150 268h68v11a9 9 0 0 1-9 9h-50a9 9 0 0 1-9-9z" fill="#DFA01E" />
                <circle cx="184" cy="256" r="6.500" fill="#0B2733" /><path d="M181 257h6v14h-6z" fill="#0B2733" />
              </g>
            </Dewy>
          </div>
        </section>

        <section className="questions">
          <div className="wrap">
            <h2>Questions</h2>
            {QUESTIONS.map(([question, answer]) => (
              <details key={question} name="questions">
                <summary>{question}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="get" id="get">
          <div className="sun" />
          <div className="wrap get-grid">
            <div>
              <h2>Everybody cries. Hardly anybody writes it down.</h2>
              <StoreButtons />
            </div>
            <Dewy state="dry" className="get-dewy" />
            <div className="qr">
              <Image src="/art/qr.svg" width={120} height={120} alt="" unoptimized />
              <p>Point your phone’s camera here</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
