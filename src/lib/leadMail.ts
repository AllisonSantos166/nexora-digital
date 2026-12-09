import { hasErrors, validateContact, validateQuote } from './validate'

/*
  One place builds the notification e-mail, so the Vercel Function and the
  Worker in `bun run dev` answer with the same words and the same rules. The
  browser is never trusted: every field is validated again here with the rules
  the form already uses.
*/

export type LeadKind = 'orcamento' | 'contato'

export type LeadMessage = { subject: string; text: string; replyTo: string }

export type LeadResult =
  | { ok: true; message: LeadMessage }
  | { ok: false; errors: Record<string, string | undefined> }

/** One line of text: no line breaks, so nobody injects a mail header. */
const line = (value: unknown, max: number) =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : ''

/** A whole paragraph of what the visitor wrote, kept as it is. */
const block = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

const received = () => new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })

export function leadMail(value: unknown): LeadResult {
  const v = (value ?? {}) as Record<string, string>
  const page = line(v.page, 80) || '/'

  if (v.kind === 'orcamento') {
    const errors = validateQuote(v)
    if (hasErrors(errors)) return { ok: false, errors }
    const name = line(v.name, 80)
    const organisation = line(v.organisation, 100)
    const role = line(v.role, 80)
    const notes = block(v.notes, 1000)
    const text = [
      'Novo pedido de orçamento pelo site.',
      '',
      `Nome: ${name}`,
      `E-mail: ${line(v.email, 120)}`,
      `Empresa ou projeto: ${organisation}${role ? ` · ${role}` : ''}`,
      `Tipo de projeto: ${line(v.segmentLabel, 60) || line(v.segment, 40)}`,
      `Prazo: ${line(v.timeline, 60)}`,
      `Observações: ${notes || 'nenhuma'}`,
      '',
      `Página: ${page}`,
      `Recebido em: ${received()}`,
      '',
      'Responda este e-mail para falar direto com quem pediu.',
    ].join('\n')
    return { ok: true, message: { subject: `Orçamento — ${organisation || name}`, text, replyTo: line(v.email, 120) } }
  }

  if (v.kind === 'contato') {
    const errors = validateContact(v)
    if (hasErrors(errors)) return { ok: false, errors }
    const name = line(v.name, 80)
    const text = [
      'Nova mensagem pelo site.',
      '',
      `Assunto: ${line(v.topicLabel, 60) || line(v.topic, 40)}`,
      `Nome: ${name}`,
      `E-mail: ${line(v.email, 120)}`,
      '',
      block(v.message, 2000),
      '',
      `Página: ${page}`,
      `Recebido em: ${received()}`,
      '',
      'Responda este e-mail para falar direto com quem escreveu.',
    ].join('\n')
    return { ok: true, message: { subject: `Contato — ${name}`, text, replyTo: line(v.email, 120) } }
  }

  return { ok: false, errors: { kind: 'Escolha o tipo de pedido.' } }
}
