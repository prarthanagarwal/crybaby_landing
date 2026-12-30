import type { DewyState } from '@/art/dewy'
import { Dewy } from './Dewy'
import { Footer } from './Footer'
import { Header } from './Header'

/** Every page that is there to be read: a yellow top with Dewy, then the words. */
export function Doc({ title, intro, state = 'calm', children }: { title: string; intro: string; state?: DewyState; children: React.ReactNode }) {
  return (
    <>
      <div className="doc-top">
        <Header />
        <div className="wrap doc-head">
          <div><h1>{title}</h1><p className="lead">{intro}</p></div>
          <Dewy state={state} />
        </div>
      </div>
      <main id="main" className="doc">{children}</main>
      <Footer />
    </>
  )
}
