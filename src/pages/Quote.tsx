import { ArrowLeft, Mail, MessageCircle } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

import { BrowserMockup } from '../components/BrowserMockup'
import { Button, buttonClass } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { ChoiceGroup, Stepper, SuccessMark } from '../components/Controls'
import { Field, Input, Textarea } from '../components/Field'
import { Streaks } from '../components/Streaks'
import { Eyebrow } from '../components/Typography'
import { catalog, contactInfo, quote } from '../content'
import { sendLead } from '../lib/lead'
import { Link, useLocation } from '../lib/router'
import { useStored } from '../lib/store'
import { PROJECT_TYPES, hasErrors, validateQuote, validateQuoteStep1, validateQuoteStep2 } from '../lib/validate'
import type { QuoteInput } from '../lib/validate'
import { mailtoUrl, openWhatsApp, whatsappUrl } from '../lib/whatsapp'

type Draft = QuoteInput
const empty: Draft = { name: '', email: '', organisation: '', role: '', segment: '', timeline: '', notes: '' }
type Receipt = { name: string; email: string; segment: string; at: string; message: string }

export function Quote() {
  const { search } = useLocation()
  const [draft, setDraft, clearDraft] = useStored<Draft>('quote-draft', empty)
  const [receipt, setReceipt, clearReceipt] = useStored<Receipt | null>('quote-receipt', null)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState<Partial<Record<keyof Draft, string>>>({})
  const heading = useRef<HTMLHeadingElement>(null)
  const firstRender = useRef(true)

  // ?segment=institucional preselects the project type (links from the other pages).
  useEffect(() => {
    const seg = new URLSearchParams(search).get('segment')
    if (seg && PROJECT_TYPES.includes(seg as (typeof PROJECT_TYPES)[number]) && !draft.segment) setDraft((d) => ({ ...d, segment: seg }))
  }, [search, draft.segment, setDraft])

  // ?itens=INV-WEB-001,INV-MOU-007 comes from the catalog and fills the notes.
  useEffect(() => {
    const raw = new URLSearchParams(search).get('itens')
    if (!raw) return
    const codes = raw.split(',').map((code) => code.trim().toUpperCase())
    const names = catalog.items.filter((item) => codes.includes(item.code)).map((item) => `${item.name} (${item.code})`)
    if (!names.length) return
    setDraft((d) => {
      const notes = d.notes ?? ''
      return notes.includes(names[0])
        ? d
        : { ...d, notes: [notes.trim(), `Itens do catálogo: ${names.join(', ')}.`].filter(Boolean).join('\n\n') }
    })
  }, [search, setDraft])

  // Move focus to the step heading when the step changes.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    heading.current?.focus()
  }, [step, receipt])

  const set = (k: keyof Draft, v: string) => {
    setDraft((d) => ({ ...d, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const focusFirstError = (errs: object) => {
    const first = Object.keys(errs)[0]
    requestAnimationFrame(() => document.querySelector<HTMLElement>(`[data-field="${first}"] input, [data-field="${first}"] textarea`)?.focus())
  }

  const next = (e: FormEvent) => {
    e.preventDefault()
    const errs = step === 0 ? validateQuoteStep1(draft) : validateQuoteStep2(draft)
    setErrors(errs)
    if (hasErrors(errs)) return focusFirstError(errs)
    setStep((s) => s + 1)
  }

  const segmentLabel = (id: string) => quote.segments.find((s) => s.id === id)?.label ?? id

  const message = (d: Draft) => {
    const org = [d.organisation, d.role].filter(Boolean).join(' · ')
    return [
      'Olá! Vim pelo site da Inovavexa Studio e gostaria de solicitar um orçamento para o meu projeto.',
      '',
      `Nome: ${d.name}`,
      `E-mail: ${d.email}`,
      `Empresa ou projeto: ${org}`,
      `Tipo de projeto: ${segmentLabel(d.segment)}`,
      `Prazo: ${d.timeline}`,
      d.notes?.trim() ? `Observações: ${d.notes.trim()}` : '',
    ]
      .filter((line) => line !== '')
      .join('\n')
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const errs = validateQuote(draft)
    setErrors(errs)
    if (hasErrors(errs)) {
      setStep(errs.name || errs.email || errs.organisation || errs.segment ? 0 : 1)
      return focusFirstError(errs)
    }
    const text = message(draft)
    openWhatsApp(text)
    sendLead({ kind: 'orcamento', ...draft, segmentLabel: segmentLabel(draft.segment) })
    setReceipt({ name: draft.name, email: draft.email, segment: draft.segment, at: new Date().toISOString(), message: text })
    clearDraft()
    setStep(0)
  }

  const link = receipt?.message ? whatsappUrl(receipt.message) : ''
  const mail = receipt?.message ? mailtoUrl(`Orçamento — ${receipt.name}`, receipt.message, contactInfo.email) : ''

  return (
    <section aria-labelledby="quote-title" className="relative isolate overflow-hidden pb-24 pt-28 sm:pt-36">
      <div className="absolute inset-x-0 top-[400px] -z-10 h-[420px] opacity-70 lg:top-[360px]" aria-hidden>
        <Streaks intensity={0.9} />
      </div>
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#050208_0%,#050208_60%,#1b0a33_100%)]" aria-hidden />
      <Container size="xl" className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col items-start gap-5 lg:pt-10">
          <Eyebrow>{quote.eyebrow}</Eyebrow>
          <h1 id="quote-title" className="display text-balance text-[44px] sm:text-[60px]">
            {quote.title}
          </h1>
          <p className="max-w-[460px] text-[18px] leading-[1.55] text-muted">{quote.body}</p>
          <BrowserMockup variant="institutional" label="" className="mt-6 w-full max-w-[360px] opacity-90" />
        </div>

        <Card className="p-6 sm:p-9">
          {receipt ? (
            <div className="rise-in flex flex-col items-start gap-4" role="status">
              <SuccessMark />
              <h2 ref={heading} tabIndex={-1} className="text-[28px] font-medium tracking-[-0.02em] outline-none">
                {quote.success.title}
              </h2>
              <p className="text-[16px] text-muted">{quote.success.body}</p>
              <dl className="mt-2 grid w-full gap-x-6 gap-y-3 rounded-[20px] bg-white/[0.04] p-5 text-[15px] sm:grid-cols-2">
                {[
                  ['Tipo de projeto', segmentLabel(receipt.segment)],
                  ['Nome', receipt.name],
                  ['Responder para', receipt.email],
                  ['Enviado em', new Date(receipt.at).toLocaleDateString('pt-BR')],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-faint">{k}</dt>
                    <dd className="break-words text-white">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-2 flex flex-wrap gap-2">
                {link ? (
                  <a href={link} target="_blank" rel="noreferrer" className={buttonClass('primary', 'md')}>
                    <MessageCircle className="size-4" aria-hidden />
                    Abrir o WhatsApp
                  </a>
                ) : null}
                {mail ? (
                  <a href={mail} className={buttonClass('secondary', 'md')}>
                    <Mail className="size-4" aria-hidden />
                    Enviar por e-mail
                  </a>
                ) : null}
                <Button variant="ghost" onClick={clearReceipt}>
                  Pedir outro orçamento
                </Button>
              </div>
            </div>
          ) : (
            <div key={`step-${step}`} className="rise-in">
              <Stepper steps={quote.steps} current={step} />
              <h2 ref={heading} tabIndex={-1} className="mt-8 text-[24px] font-medium tracking-[-0.02em] outline-none">
                {quote.steps[step]}
              </h2>

              {step === 0 ? (
                <form onSubmit={next} noValidate className="mt-6 flex flex-col gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div data-field="name">
                      <Field label="Nome completo" error={errors.name}>
                        {(p) => <Input {...p} autoComplete="name" value={draft.name} onChange={(e) => set('name', e.target.value)} />}
                      </Field>
                    </div>
                    <div data-field="email">
                      <Field label="E-mail" error={errors.email}>
                        {(p) => <Input {...p} type="email" autoComplete="email" value={draft.email} onChange={(e) => set('email', e.target.value)} />}
                      </Field>
                    </div>
                    <div data-field="organisation">
                      <Field label="Empresa ou projeto" error={errors.organisation}>
                        {(p) => <Input {...p} autoComplete="organization" value={draft.organisation} onChange={(e) => set('organisation', e.target.value)} />}
                      </Field>
                    </div>
                    <Field label="Cargo" optional>
                      {(p) => <Input {...p} autoComplete="organization-title" value={draft.role ?? ''} onChange={(e) => set('role', e.target.value)} />}
                    </Field>
                  </div>
                  <div data-field="segment">
                    <ChoiceGroup legend="Tipo de projeto" options={quote.segments} value={draft.segment} onChange={(v) => set('segment', v)} error={errors.segment} columns={2} />
                  </div>
                  <div className="mt-2 flex justify-end">
                    <Button type="submit" size="lg">
                      Continuar
                    </Button>
                  </div>
                </form>
              ) : step === 1 ? (
                <form onSubmit={next} noValidate className="mt-6 flex flex-col gap-6">
                  <div data-field="timeline">
                    <ChoiceGroup
                      legend="Prazo desejado"
                      columns={2}
                      options={quote.timelines.map((f) => ({ id: f, label: f }))}
                      value={draft.timeline}
                      onChange={(v) => set('timeline', v)}
                      error={errors.timeline}
                    />
                  </div>
                  <div data-field="notes">
                    <Field label="Conte mais sobre o projeto" optional hint="Segmento, referências, funcionalidades, o que já existe." error={errors.notes}>
                      {(p) => <Textarea {...p} value={draft.notes ?? ''} onChange={(e) => set('notes', e.target.value)} />}
                    </Field>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <Button variant="ghost" onClick={() => setStep(0)}>
                      <ArrowLeft className="size-4" aria-hidden />
                      Voltar
                    </Button>
                    <Button type="submit" size="lg">
                      Revisar
                    </Button>
                  </div>
                </form>
              ) : (
                <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-6">
                  <dl className="flex flex-col divide-y divide-white/10 rounded-[20px] bg-white/[0.04] px-5">
                    {(
                      [
                        ['Nome', draft.name, 0],
                        ['E-mail', draft.email, 0],
                        ['Empresa', [draft.organisation, draft.role].filter(Boolean).join(', '), 0],
                        ['Tipo de projeto', segmentLabel(draft.segment), 0],
                        ['Prazo', draft.timeline, 1],
                        ['Observações', draft.notes || 'Nenhuma', 1],
                      ] as const
                    ).map(([k, v, s]) => (
                      <div key={k} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-3.5">
                        <dt className="col-start-1 row-start-1 text-[13px] text-faint">{k}</dt>
                        <dd className="col-start-1 row-start-2 break-words text-[15px] text-white">{v}</dd>
                        <dd className="col-start-2 row-span-2 row-start-1">
                          <Button variant="ghost" size="sm" onClick={() => setStep(s)} aria-label={`Editar ${k.toLowerCase()}`}>
                            Editar
                          </Button>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="text-[13px] text-faint">
                    O resumo abre no seu WhatsApp já escrito e uma cópia vai por e-mail para o nosso atendimento, para o pedido não se perder. Seu rascunho fica neste dispositivo. Veja a{' '}
                    <Link href="/privacidade" className="text-soft underline underline-offset-4 hover:text-white">
                      política de privacidade
                    </Link>
                    .
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Button variant="ghost" onClick={() => setStep(1)}>
                      <ArrowLeft className="size-4" aria-hidden />
                      Voltar
                    </Button>
                    <div className="flex flex-wrap items-center gap-2">
                      <a href={mailtoUrl(`Orçamento — ${draft.organisation || draft.name}`, message(draft), contactInfo.email)} className={buttonClass('secondary', 'lg')}>
                        <Mail className="size-4" aria-hidden />
                        Prefiro e-mail
                      </a>
                      <Button type="submit" size="lg">
                        <MessageCircle className="size-4" aria-hidden />
                        Enviar pelo WhatsApp
                      </Button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          )}
        </Card>
      </Container>
    </section>
  )
}
