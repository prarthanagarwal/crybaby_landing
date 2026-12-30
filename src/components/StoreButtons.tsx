import { APP_STORE, PLAY_STORE } from '@/site'

export function StoreButtons() {
  return (
    <div className="stores">
      <a className="button" href={APP_STORE}>Get it for iPhone</a>
      <a className="button button-white" href={PLAY_STORE}>Get it for Android</a>
    </div>
  )
}
