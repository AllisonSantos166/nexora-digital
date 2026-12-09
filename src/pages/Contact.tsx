import { Mail, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

import { Button, buttonClass } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { ChoiceGroup, SuccessMark } from '../components/Controls'
import { Field, Input, Textarea } from '../components/Field'
import { PageHeader } from '../components/PageHeader'
import { contact, contactInfo } from '../content'
import { sendLead } from '../lib/lead'
import { useLocation } from '../lib/router'
import { useStored } from '../lib/store'
import { TOPICS, hasErrors, validateContact } from '../lib/validate'
import type { ContactInput } from '../lib/validate'
import { mailtoUrl, openWhatsApp, whatsappUrl } from '../lib/whatsapp'

const empty: ContactInput = { name: '', email: '', topic: '', message: '' }
type Sent = { message: string; mail: string }

export function Contact() {
  const { search } = useLocation()
  const [v, setV] = useState<ContactInput>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string>>>({})
  const [sent, setSent] = useStored<Sent | null>('contact-sent', null)

  // ?topic=parceria preselects the topic.
  useEffect(() => {
    const t = new URLSearchParams(search).get('topic')
    if (t && TOPICS.includes(t as (typeof TOPICS)[number])) setV((x) => ({ ...x, topic: t }))
  }, [search])

  const set = (k: keyof ContactInput, val: string) => {
    setV((x) => ({ ...x, [k]: val }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const errs = validateContact(v)
    setErrors(errs)
    if (hasErrors(errs)) {
      const first = Object.keys(errs)[0]
      document.querySelector<HTMLElement>(`[data-field="${first}"] input, [data-field="${first}"] textarea`)?.focus()
      return
    }
    const topic = contact.topics.find((t) => t.id === v.topic)?.label ?? 'Contato'
    const text = [
      `Olá, Inovavexa Studio! Gostaria de tratar do seguinte assunto: ${topic}`,
      '',
      `Nome: ${v.name}`,
      `E-mail: ${v.email}`,
      '',
      v.message,
    ].join('\n')
    openWhatsApp(text)
    sendLead({ kind: 'contato', ...v, topicLabel: topic })
    setSent({ message: text, mail: mailtoUrl(`${topic} — ${v.name}`, text) })
    setV(empty)
  }

  return (
    <>
      <PageHeader eyebrow={contact.eyebrow} title={contact.title} body={contact.body} />
      <section aria-label="Formulário de contato" className="pb-24">
        <Container size="md">
          <ul className="mb-3 grid gap-3 sm:grid-cols-3">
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
                href={`mailto:${contactInfo.supportEmail}`}
                className="depth relative flex min-h-16 flex-col justify-center gap-0.5 rounded-[18px] bg-surface px-5 py-4 transition-colors hover:bg-surface-2"
              >
                <span className="text-[13px] text-faint">{contact.support.title}</span>
                <span className="break-all text-[15px] font-medium text-white">{contactInfo.supportEmail}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contactInfo.email}`}
                className="depth relative flex min-h-16 flex-col justify-center gap-0.5 rounded-[18px] bg-surface px-5 py-4 transition-colors hover:bg-surface-2"
              >
                <span className="text-[13px] text-faint">{contact.sales.title}</span>
                <span className="break-all text-[15px] font-medium text-white">{contactInfo.email}</span>
              </a>
            </li>
          </ul>
          <p className="mb-6 text-[13px] text-faint">{contact.response}</p>
          <Card className="p-6 sm:p-9">
            {sent ? (
              <div className="flex flex-col items-start gap-4" role="status">
                <SuccessMark />
                <h2 className="text-[26px] font-medium tracking-[-0.02em]">{contact.success.title}</h2>
                <p className="text-[16px] text-muted">{contact.success.body}</p>
                <div className="flex flex-wrap gap-2">
                  <a href={whatsappUrl(sent.message)} target="_blank" rel="noreferrer" className={buttonClass('primary', 'md')}>
                    <MessageCircle className="size-4" aria-hidden />
                    Abrir o WhatsApp
                  </a>
                  <a href={sent.mail} className={buttonClass('secondary', 'md')}>
                    <Mail className="size-4" aria-hidden />
                    Enviar por e-mail
                  </a>
                </div>
                <Button variant="ghost" onClick={() => setSent(null)}>
                  Escrever outra mensagem
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="flex flex-col gap-5" aria-label="Fale com a Inovavexa">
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
                <p className="text-[13px] text-faint">A mensagem abre no seu WhatsApp já escrita e uma cópia vai por e-mail para o nosso atendimento.</p>
                <div className="flex flex-wrap items-center gap-2">
                  <Button type="submit" size="lg">
                    <MessageCircle className="size-4" aria-hidden />
                    Enviar pelo WhatsApp
                  </Button>
                  <a href={mailtoUrl('Contato pelo site', `${v.name} · ${v.email}\n\n${v.message}`)} className={buttonClass('secondary', 'lg')}>
                    <Mail className="size-4" aria-hidden />
                    Prefiro e-mail
                  </a>
                </div>
              </form>
            )}
          </Card>
        </Container>
      </section>
    </>
  )
}
