import type { Metadata } from 'next'
import Link from 'next/link'
import { Doc } from '@/components/Doc'

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What CryBaby keeps, what stays on your phone, and what it never does.',
  alternates: { canonical: '/privacy' },
}

export default function Privacy() {
  return (
    <Doc title="Privacy" intro="What we keep, what stays on your phone, and what we never do.">
      <p>Last changed: 30 December 2026</p>
      <h2>What we keep</h2>
      <ul>
        <li>Your account: the email address and name that Apple or Google gives us when you sign in. With Apple you can hide your email.</li>
        <li>Your pages: how much, what it was about, when, how it felt, and any words you add.</li>
        <li>Your badges and settings, and the time zone you write in, so dates and reminders are right.</li>
        <li>If you turn on reminders: an address for your phone, so they can reach it.</li>
      </ul>
      <h2>What stays on your phone</h2>
      <ul>
        <li>The person you choose to call, and their number.</li>
        <li>Your app lock. We never see your face, finger or code.</li>
        <li>Pages you write without a signal or before you sign in, until they are saved to your account.</li>
      </ul>
      <h2>What we count</h2>
      <p>The app counts how often two things happen: a page is saved, or a reminder is opened. The counts carry no name, no email and nothing you wrote. You can turn this off under Settings, Count usage.</p>
      <p>Patterns can say how many people out of a hundred cry about the same thing. That is worked out from everybody’s pages together, only when at least 20 people share it, and never says who.</p>
      <p>This website counts visits to its pages, without cookies. It also shows how many accounts there are in total.</p>
      <h2>What we don’t do</h2>
      <p>No ads, no selling, no tracking across other apps and websites. We don’t ask for your location, photos or contacts.</p>
      <h2>Who helps us run it</h2>
      <p>Supabase stores accounts and pages. PostHog keeps the counts from the app. Expo, Apple and Google deliver reminders, and Apple and Google handle sign-in. Vercel runs this website and counts its visits. Resend carries the message if you ask us here to delete your account.</p>
      <h2>How it is protected</h2>
      <p>Data is encrypted on its way to our server and where it is stored, and each account can only read its own pages. It is not end-to-end encrypted: we run the database, and we don’t read pages.</p>
      <h2>Your choices</h2>
      <p>Change or delete a page at any time. Take a copy under Settings, Export my pages. Delete your account under Settings, Delete account: that deletes your pages, your badges and your account, and can’t be undone. You can also <Link href="/delete-account">ask us to delete it</Link>.</p>
      <h2>Children</h2>
      <p>CryBaby is for people aged 13 and over. If you are under 18, ask a parent or guardian first. If a child under 13 has an account, write to us and we will delete it.</p>
      <h2>Contact</h2>
      <p><a href="mailto:privacy@crybaby.app">privacy@crybaby.app</a></p>
    </Doc>
  )
}
