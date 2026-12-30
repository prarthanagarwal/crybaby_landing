import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Figtree } from 'next/font/google'
import { APP_STORE, SITE, SUMMARY } from '@/site'
import './globals.css'

const figtree = Figtree({ subsets: ['latin'], variable: '--font' })

export const viewport: Viewport = { themeColor: '#FFD056' }

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'CryBaby, the little book for big cries', template: '%s | CryBaby' },
  description: SUMMARY,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'CryBaby', url: '/' },
  twitter: { card: 'summary_large_image', creator: '@prarthanagarwal' },
  itunes: { appId: APP_STORE.replace(/\D/g, '') },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={figtree.variable}>
      <body>
        <a className="skip" href="#main">Skip to the content</a>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
