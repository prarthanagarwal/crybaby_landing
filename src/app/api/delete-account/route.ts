const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Mails a deletion request to the inbox that handles them. Nothing is deleted here. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  const reason = typeof body?.reason === 'string' ? body.reason.trim().slice(0, 500) : ''
  if (email.length > 254 || !EMAIL.test(email)) return Response.json({ error: 'That is not an email address.' }, { status: 400 })

  // shortcut: no rate limit, so it can be spammed; add one if the inbox fills up
  const answer = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'CryBaby <onboarding@resend.dev>',
      to: 'assistance.crybaby@gmail.com',
      subject: 'CryBaby: please delete an account',
      text: `Email: ${email}\nReason: ${reason || 'none given'}\n\nCheck that the request comes from this address before deleting anything.`,
    }),
  }).catch((error) => { console.error('Could not reach the mail service:', error) })
  if (!answer?.ok) {
    if (answer) console.error('The mail service refused the deletion request:', answer.status, await answer.text())
    return Response.json({ error: 'The request was not sent.' }, { status: 502 })
  }
  return Response.json({ ok: true })
}
