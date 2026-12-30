import type { Metadata } from 'next'
import Link from 'next/link'
import { Doc } from '@/components/Doc'
import { SUPPORT } from '@/site'

export const metadata: Metadata = {
  title: 'Terms',
  description: 'The terms for using CryBaby.',
  alternates: { canonical: '/terms' },
}

export default function Terms() {
  return (
    <Doc title="Terms" intro="The short agreement between you and CryBaby.">
      <p>Last changed: 30 December 2026</p>
      <h2>Using the app</h2>
      <p>By using CryBaby you agree to these terms. If you don’t agree with them, please don’t use it.</p>
      <h2>Who it is for</h2>
      <p>You must be at least 13 years old. If you are under 18, you need permission from a parent or guardian.</p>
      <h2>It is a notebook, not medical care</h2>
      <p>CryBaby doesn’t diagnose or treat anything, and it doesn’t replace a doctor or a therapist. If you are in danger, call your local emergency number. Helplines in the app are run by other organisations, not by us.</p>
      <h2>What we ask of you</h2>
      <ul>
        <li>Use it for yourself, not for a business.</li>
        <li>Keep your sign-in to yourself.</li>
        <li>Don’t try to break it, or to reach anybody else’s pages.</li>
      </ul>
      <h2>Your pages</h2>
      <p>What you write is yours. We only use it to run the app for you, as the <Link href="/privacy">privacy page</Link> says. You can export or delete it at any time.</p>
      <h2>Badges</h2>
      <p>Badges are for fun. They belong to your account, have no money value and can’t be moved to another one.</p>
      <h2>Contact</h2>
      <p><a href={`mailto:${SUPPORT}`}>{SUPPORT}</a></p>
    </Doc>
  )
}
