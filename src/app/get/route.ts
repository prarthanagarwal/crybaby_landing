import { APP_STORE, PLAY_STORE } from '@/site'

/** Where the QR code leads: the right store for the phone, or back to the page. */
export function GET(request: Request) {
  const agent = request.headers.get('user-agent') ?? ''
  const to = /iPhone|iPad|iPod/.test(agent) ? APP_STORE : /Android/.test(agent) ? PLAY_STORE : new URL('/#get', request.url).href
  return new Response(null, { status: 307, headers: { Location: to, Vary: 'User-Agent', 'Cache-Control': 'private, no-store' } })
}
