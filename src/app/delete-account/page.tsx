import type { Metadata } from 'next'
import { Doc } from '@/components/Doc'
import { DeleteForm } from './DeleteForm'

export const metadata: Metadata = {
  title: 'Delete your account',
  description: 'How to delete your CryBaby account and everything in it.',
  alternates: { canonical: '/delete-account' },
  robots: { index: false },
}

export default function DeleteAccount() {
  return (
    <Doc title="Delete your account" intro="The quickest way is in the app, and it happens at once." state="worry">
      <h2>In the app</h2>
      <ol>
        <li>Open You, then Settings.</li>
        <li>To keep your pages, choose Export my pages first.</li>
        <li>Choose Delete account.</li>
      </ol>
      <p>This deletes your account, your pages and your badges. It can’t be undone.</p>
      <h2>Without the app</h2>
      <p>Send us the email address you sign in with. We may write to it first, to check that it’s really you. Then we delete the same things.</p>
      <DeleteForm />
    </Doc>
  )
}
