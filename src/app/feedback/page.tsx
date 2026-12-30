import type { Metadata } from 'next'
import { Doc } from '@/components/Doc'
import { SUPPORT } from '@/site'

export const metadata: Metadata = {
  title: 'Write to us',
  description: 'Something broken, missing or good in CryBaby? Write to us.',
  alternates: { canonical: '/feedback' },
}

export default function Feedback() {
  return (
    <Doc title="Write to us" intro="Something broken, missing or good? Tell us." state="wait">
      <p>If something went wrong, say which phone you have and what you tapped just before. Please leave out anything private from your pages.</p>
      <p><a className="button" href={`mailto:${SUPPORT}`}>{SUPPORT}</a></p>
      <p>Or say hello on <a href="https://x.com/prarthanagarwal">X</a>.</p>
    </Doc>
  )
}
