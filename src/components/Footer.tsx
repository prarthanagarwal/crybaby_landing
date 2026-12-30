import Link from 'next/link'

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>CryBaby is a notebook. It isn’t medical care and doesn’t replace it. If you are in danger, call your local emergency number.</p>
        <nav aria-label="More">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/delete-account">Delete your account</Link>
          <Link href="/feedback">Write to us</Link>
          <a href="https://www.instagram.com/prarthan_agarwal/">Instagram</a>
          <a href="https://x.com/prarthanagarwal">X</a>
        </nav>
        <p>Made by <a href="https://prarthanagarwal.com">Prarthan Agarwal</a></p>
      </div>
    </footer>
  )
}
