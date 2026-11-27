// Validation shared by the forms and the Worker, so both give the same answer.

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const PROJECT_TYPES = ['institucional', 'loja', 'landing', 'app'] as const
export const TOPICS = ['orcamento', 'parceria', 'imprensa', 'outro'] as const

type Errors<T> = Partial<Record<keyof T, string>>

export function validateEmail(email: string): string | undefined {
  if (!email.trim()) return 'Informe seu e-mail.'
  if (!EMAIL_RE.test(email.trim())) return 'Informe um e-mail válido, como voce@empresa.com.br.'
  return undefined
}

function validateName(name: string): string | undefined {
  const n = name.trim()
  if (n.length < 2) return 'Informe seu nome completo.'
  if (n.length > 80) return 'Mantenha o nome com menos de 80 caracteres.'
  return undefined
}

export type QuoteInput = {
  name: string
  email: string
  organisation: string
  role?: string
  segment: string
  fleetSize: string
  timeline: string
  notes?: string
}

export function validateQuoteStep1(v: Partial<QuoteInput>): Errors<QuoteInput> {
  const e: Errors<QuoteInput> = {}
  const name = validateName(v.name ?? '')
  if (name) e.name = name
  const email = validateEmail(v.email ?? '')
  if (email) e.email = email
  const org = (v.organisation ?? '').trim()
  if (org.length < 2) e.organisation = 'Informe a empresa ou o nome do projeto.'
  else if (org.length > 100) e.organisation = 'Mantenha este campo com menos de 100 caracteres.'
  if (!PROJECT_TYPES.includes((v.segment ?? '') as (typeof PROJECT_TYPES)[number])) e.segment = 'Escolha o tipo de projeto.'
  return e
}

export function validateQuoteStep2(v: Partial<QuoteInput>): Errors<QuoteInput> {
  const e: Errors<QuoteInput> = {}
  if (!v.fleetSize) e.fleetSize = 'Escolha uma faixa de investimento.'
  if (!v.timeline) e.timeline = 'Escolha um prazo.'
  if ((v.notes ?? '').length > 1000) e.notes = 'Mantenha as observações com menos de 1.000 caracteres.'
  return e
}

export function validateQuote(v: Partial<QuoteInput>): Errors<QuoteInput> {
  return { ...validateQuoteStep1(v), ...validateQuoteStep2(v) }
}

export type ContactInput = { name: string; email: string; topic: string; message: string }

export function validateContact(v: Partial<ContactInput>): Errors<ContactInput> {
  const e: Errors<ContactInput> = {}
  const name = validateName(v.name ?? '')
  if (name) e.name = name
  const email = validateEmail(v.email ?? '')
  if (email) e.email = email
  if (!TOPICS.includes((v.topic ?? '') as (typeof TOPICS)[number])) e.topic = 'Escolha um assunto.'
  const msg = (v.message ?? '').trim()
  if (msg.length < 20) e.message = `Escreva pelo menos 20 caracteres (${msg.length} até agora).`
  else if (msg.length > 2000) e.message = 'Mantenha a mensagem com menos de 2.000 caracteres.'
  return e
}

export type ApplicationInput = { role: string; name: string; email: string; link: string; note: string }

export function validateApplication(v: Partial<ApplicationInput>, roles: string[]): Errors<ApplicationInput> {
  const e: Errors<ApplicationInput> = {}
  if (!roles.includes(v.role ?? '')) e.role = 'Esta vaga não está aberta.'
  const name = validateName(v.name ?? '')
  if (name) e.name = name
  const email = validateEmail(v.email ?? '')
  if (email) e.email = email
  const link = (v.link ?? '').trim()
  if (!link) e.link = 'Adicione um link para currículo, LinkedIn ou portfólio.'
  else if (!/^https?:\/\/[^\s.]+\.[^\s]{2,}$/i.test(link)) e.link = 'Informe um link completo começando com https://'
  const note = (v.note ?? '').trim()
  if (note.length < 30) e.note = `Conte um pouco mais: pelo menos 30 caracteres (${note.length} até agora).`
  else if (note.length > 2000) e.note = 'Mantenha este campo com menos de 2.000 caracteres.'
  return e
}

export function hasErrors(e: object) {
  return Object.keys(e).length > 0
}
