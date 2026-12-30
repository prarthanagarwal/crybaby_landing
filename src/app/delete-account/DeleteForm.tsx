'use client'

import { useState } from 'react'
import { SUPPORT } from '@/site'

export function DeleteForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  const send = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const { email, reason } = Object.fromEntries(new FormData(event.currentTarget))
    setStatus('sending')
    try {
      const answer = await fetch('/api/delete-account', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, reason }) })
      setStatus(answer.ok ? 'sent' : 'failed')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') return <p role="status" className="form-done"><strong>We have your request.</strong> We’ll use the address you gave us if we need to check anything.</p>
  return (
    <form onSubmit={send} className="form">
      <label htmlFor="email">Your email address</label>
      <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} />
      <label htmlFor="reason">Why are you leaving? You can skip this.</label>
      <textarea id="reason" name="reason" rows={3} maxLength={500} />
      <button className="button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Ask us to delete it'}</button>
      <p role="alert">{status === 'failed' && <>That didn’t send. Try again, or write to <a href={`mailto:${SUPPORT}`}>{SUPPORT}</a>.</>}</p>
    </form>
  )
}
