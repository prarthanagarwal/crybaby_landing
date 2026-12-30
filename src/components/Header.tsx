import Link from 'next/link'
import { Dewy } from './Dewy'

export function Header() {
  return (
    <header className="header wrap">
      <Link href="/" className="wordmark"><Dewy />CryBaby</Link>
      <Link href="/#get" className="button button-white button-small">Get the app</Link>
    </header>
  )
}
