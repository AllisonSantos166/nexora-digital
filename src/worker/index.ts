import { Hono } from 'hono'

import { jobs } from '../content'
import { hasErrors, validateApplication, validateContact, validateEmail, validateQuote } from '../lib/validate'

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

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/orcamento', async (c) => {
  const v = await body<Record<string, string>>(c)
  if (!v) return c.json({ error: 'Envie um corpo JSON.' }, 400)
  const errors = validateQuote(v)
  if (hasErrors(errors)) return c.json({ error: 'Confira os campos destacados.', errors }, 422)
  return c.json({ ok: true, reference: `NX-${Date.now().toString(36).toUpperCase()}` })
})

app.post('/api/contact', async (c) => {
  const v = await body<Record<string, string>>(c)
  if (!v) return c.json({ error: 'Envie um corpo JSON.' }, 400)
  const errors = validateContact(v)
  if (hasErrors(errors)) return c.json({ error: 'Confira os campos destacados.', errors }, 422)
  return c.json({ ok: true })
})

app.post('/api/apply', async (c) => {
  const v = await body<Record<string, string>>(c)
  if (!v) return c.json({ error: 'Envie um corpo JSON.' }, 400)
  const errors = validateApplication(v, jobs.map((j) => j.slug))
  if (hasErrors(errors)) return c.json({ error: 'Confira os campos destacados.', errors }, 422)
  return c.json({ ok: true })
})

app.post('/api/subscribe', async (c) => {
  const v = await body<{ email: string }>(c)
  if (!v) return c.json({ error: 'Envie um corpo JSON.' }, 400)
  const err = validateEmail(v.email ?? '')
  if (err) return c.json({ error: err, errors: { email: err } }, 422)
  return c.json({ ok: true })
})

app.all('/api/*', (c) => c.json({ error: 'Não encontrado' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
