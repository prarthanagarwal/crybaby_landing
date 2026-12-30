import Link from 'next/link'
import { Doc } from '@/components/Doc'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <Doc title="This page is blank" intro="Nobody wrote anything here, or it has moved." state="worry">
      <p><Link className="button" href="/">Back to the start</Link></p>
    </Doc>
  )
}
