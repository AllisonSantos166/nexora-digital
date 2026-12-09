import { leadMail } from '../src/lib/leadMail'

/*
  Vercel Function behind `POST /api/lead`. The briefing and the contact form
  send the same request the visitor sees on WhatsApp, and this route mails it to
  the studio's inbox. With no destination configured (`RESEND_API_KEY` and
  `LEAD_TO` are the variables) the route answers 503 and the page is unchanged:
  the visitor's WhatsApp still carries the message.
*/

const MAX_BODY = 16_000

function reply(payload: unknown, status: number) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  })
}

/** `process.env` without pulling Node types into a browser-typed project. */
const env = () => (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') return reply({ ok: false, error: 'Método não permitido.' }, 405)

  const raw = await request.text()
  if (raw.length > MAX_BODY) return reply({ ok: false, error: 'Pedido grande demais.' }, 413)

  let value: unknown
  try {
    value = JSON.parse(raw)
  } catch {
    return reply({ ok: false, error: 'Envie um corpo JSON.' }, 400)
  }
  if (!value || typeof value !== 'object') return reply({ ok: false, error: 'Envie um corpo JSON.' }, 400)

  // Honeypot: only a script fills the hidden field. Answer OK and drop it.
  const honeypot = (value as Record<string, unknown>).website
  if (typeof honeypot === 'string' && honeypot.trim()) return reply({ ok: true }, 200)

  const built = leadMail(value)
  if (!built.ok) return reply({ ok: false, error: 'Confira os campos destacados.', errors: built.errors }, 422)

  const { RESEND_API_KEY, LEAD_TO, LEAD_FROM } = env()
  if (!RESEND_API_KEY || !LEAD_TO) return reply({ ok: false, error: 'Destino não configurado.' }, 503)

  const mail = {
    from: LEAD_FROM?.trim() || 'Site Inovavexa <onboarding@resend.dev>',
    to: [LEAD_TO],
    subject: built.message.subject,
    text: built.message.text,
    ...(built.message.replyTo ? { reply_to: built.message.replyTo } : {}),
  }

  let sent: Response
  try {
    sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(mail),
    })
  } catch {
    return reply({ ok: false, error: 'Não foi possível avisar o atendimento.' }, 502)
  }
  if (!sent.ok) return reply({ ok: false, error: 'Não foi possível avisar o atendimento.' }, 502)

  return reply({ ok: true }, 200)
}
