import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { ChoiceGroup, Notice, SuccessMark } from '../components/Controls'
import { Field, Input, Textarea } from '../components/Field'
import { PageHeader } from '../components/PageHeader'
import { contact, contactInfo } from '../content'
import { useLocation } from '../lib/router'
import { postJson } from '../lib/store'
import { TOPICS, hasErrors, validateContact } from '../lib/validate'
import type { ContactInput } from '../lib/validate'

const empty: ContactInput = { name: '', email: '', topic: '', message: '' }

export function Contact() {
  const { search } = useLocation()
  const [v, setV] = useState<ContactInput>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [serverError, setServerError] = useState<string>()

  // ?topic=parceria preselects the topic.
  useEffect(() => {
    const t = new URLSearchParams(search).get('topic')
    if (t && TOPICS.includes(t as (typeof TOPICS)[number])) setV((x) => ({ ...x, topic: t }))
  }, [search])

  const set = (k: keyof ContactInput, val: string) => {
    setV((x) => ({ ...x, [k]: val }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validateContact(v)
    setErrors(errs)
    if (hasErrors(errs)) {
      const first = Object.keys(errs)[0]
      document.querySelector<HTMLElement>(`[data-field="${first}"] input, [data-field="${first}"] textarea`)?.focus()
      return
    }
    setStatus('sending')
    const res = await postJson('/api/contact', v)
    if (res.ok) {
      setStatus('sent')
      setV(empty)
    } else {
      setStatus('error')
      setServerError(res.error)
      if (res.errors) setErrors(res.errors)
    }
  }

  return (
    <>
      <PageHeader eyebrow={contact.eyebrow} title={contact.title} body={contact.body} />
      <section aria-label="Formulário de contato" className="pb-24">
        <Container size="md">
          <ul className="mb-4 grid gap-3 sm:grid-cols-2">
            <li>
              <a
                href={contactInfo.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="depth relative flex min-h-16 flex-col justify-center gap-0.5 rounded-[18px] bg-surface px-5 py-4 transition-colors hover:bg-surface-2"
              >
                <span className="text-[13px] text-faint">WhatsApp</span>
                <span className="text-[16px] font-medium text-white">{contactInfo.phone}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contactInfo.email}`}
                className="depth relative flex min-h-16 flex-col justify-center gap-0.5 rounded-[18px] bg-surface px-5 py-4 transition-colors hover:bg-surface-2"
              >
                <span className="text-[13px] text-faint">E-mail</span>
                <span className="break-all text-[16px] font-medium text-white">{contactInfo.email}</span>
              </a>
            </li>
          </ul>
          <Card className="p-6 sm:p-9">
            {status === 'sent' ? (
              <div className="flex flex-col items-start gap-4" role="status">
                <SuccessMark />
                <h2 className="text-[26px] font-medium tracking-[-0.02em]">Mensagem enviada</h2>
                <p className="text-[16px] text-muted">Obrigado. Vamos responder pelo e-mail que você informou.</p>
                <Button variant="secondary" onClick={() => setStatus('idle')}>
                  Enviar outra mensagem
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="flex flex-col gap-5" aria-label="Fale com a Inovavexa">
                {status === 'error' && serverError ? <Notice tone="error" title="Não conseguimos enviar">{serverError}</Notice> : null}
                <div data-field="topic">
                  <ChoiceGroup legend="Assunto" columns={4} options={contact.topics.map((t) => ({ id: t.id, label: t.label }))} value={v.topic} onChange={(t) => set('topic', t)} error={errors.topic} />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div data-field="name">
                    <Field label="Nome completo" error={errors.name}>
                      {(p) => <Input {...p} autoComplete="name" value={v.name} onChange={(e) => set('name', e.target.value)} />}
                    </Field>
                  </div>
                  <div data-field="email">
                    <Field label="E-mail" error={errors.email}>
                      {(p) => <Input {...p} type="email" autoComplete="email" value={v.email} onChange={(e) => set('email', e.target.value)} />}
                    </Field>
                  </div>
                </div>
                <div data-field="message">
                  <Field label="Mensagem" hint={`${v.message.trim().length} de pelo menos 20 caracteres`} error={errors.message}>
                    {(p) => <Textarea {...p} value={v.message} onChange={(e) => set('message', e.target.value)} />}
                  </Field>
                </div>
                <Button type="submit" size="lg" loading={status === 'sending'} className="self-start">
                  {status === 'sending' ? 'Enviando' : 'Enviar mensagem'}
                </Button>
              </form>
            )}
          </Card>
        </Container>
      </section>
    </>
  )
}
