import { Hono } from 'hono'

import { leadMail } from '../lib/leadMail'
import { hasErrors, validateContact, validateQuote } from '../lib/validate'

// The Worker in front of the static site. Every form posts here and is
// validated with the same rules the browser uses. Nothing is stored: wire each
// route to your CRM, inbox or a D1 table.
type Env = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Env }>()

async function body<T>(c: { req: { json: <U>() => Promise<U> } }): Promise<Partial<T> | null> {
  try {
    const v = await c.req.json<Partial<T>>()
    return v && typeof v === 'object' ? v : null
  } catch {
    return null
  }
}

// Security headers on every response, including the static assets served below.
app.use('*', async (c, next) => {
  await next()
  c.res.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload')
  c.res.headers.set('X-Content-Type-Options', 'nosniff')
  c.res.headers.set('X-Frame-Options', 'DENY')
  c.res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  c.res.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()')
  c.res.headers.set('Content-Security-Policy-Report-Only', "default-src 'self'; script-src 'self' https://va.vercel-scripts.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'")
})

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/orcamento', async (c) => {
  const v = await body<Record<string, string>>(c)
  if (!v) return c.json({ error: 'Envie um corpo JSON.' }, 400)
  const errors = validateQuote(v)
  if (hasErrors(errors)) return c.json({ error: 'Confira os campos destacados.', errors }, 422)
  return c.json({ ok: true, reference: `IVX-${Date.now().toString(36).toUpperCase()}` })
})

app.post('/api/contact', async (c) => {
  const v = await body<Record<string, string>>(c)
  if (!v) return c.json({ error: 'Envie um corpo JSON.' }, 400)
  const errors = validateContact(v)
  if (hasErrors(errors)) return c.json({ error: 'Confira os campos destacados.', errors }, 422)
  return c.json({ ok: true })
})

// `bun run dev` has no mail service: the lead is printed, so the whole browser
// path can be tested. In production the Vercel Function in `api/lead.ts` sends it.
app.post('/api/lead', async (c) => {
  const v = await body<Record<string, string>>(c)
  if (!v) return c.json({ error: 'Envie um corpo JSON.' }, 400)
  if ((v.website ?? '').trim()) return c.json({ ok: true })
  const built = leadMail(v)
  if (!built.ok) return c.json({ error: 'Confira os campos destacados.', errors: built.errors }, 422)
  console.log('[lead]', built.message.subject)
  console.log(built.message.text)
  return c.json({ ok: true })
})

app.all('/api/*', (c) => c.json({ error: 'Não encontrado' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
