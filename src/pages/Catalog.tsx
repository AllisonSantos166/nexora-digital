import { Check, Link2, MessageCircle, Plus, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

import { Button, buttonClass, TextLink } from '../components/Button'
import { Card } from '../components/Card'
import { ChoiceGroup } from '../components/Controls'
import { Container } from '../components/Container'
import { MorphText } from '../components/MorphText'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Eyebrow } from '../components/Typography'
import {
  catalog,
  catalogCompare,
  catalogCompareTable,
  catalogDetail,
  catalogIntent,
  catalogPlans,
  cta,
  planFinder,
} from '../content'
import type { CatalogItem } from '../content'
import { counts } from '../lib/analytics'
import { cx } from '../lib/cx'
import { Link } from '../lib/router'
import { useStored } from '../lib/store'
import { whatsappUrl } from '../lib/whatsapp'

/*
  The catalog is text and photos only: no shop, no cart, no payment. A visitor
  marks the items they want, the list is kept in this device and the button
  hands the whole thing to WhatsApp, already written.

  The marked items also travel in the address (`?itens=INV-WEB-001,…`), so a
  list can be copied into a message, reopened later or sent to the budget form.
*/

const brl = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

const itemLine = (item: CatalogItem) =>
  `• ${item.name} (${item.code})${item.unit ? ` — ${item.unit}` : ''} — ${brl(item.price)}`

/** A list that carries a site and a kit is a combined proposal. */
const bothKinds = (items: CatalogItem[]) => new Set(items.map((item) => item.kind)).size === 2

function message(items: CatalogItem[]) {
  const total = items.reduce((sum, item) => sum + item.price, 0)
  return [
    catalog.whatsappIntro,
    '',
    ...items.map(itemLine),
    '',
    `${catalog.list.total}: ${brl(total)}`,
    ...(bothKinds(items) ? ['', catalog.list.combo] : []),
  ].join('\n')
}

/** One item on its own: the shortcut for "I only want to ask about this". */
function itemMessage(item: CatalogItem) {
  return [catalog.item.intro, '', itemLine(item)].join('\n')
}

/** Reads the shared list out of the address, dropping codes that do not exist. */
function codesFrom(search: string, items: CatalogItem[]) {
  const raw = new URLSearchParams(search).get('itens')
  if (raw === null) return null
  return raw
    .split(',')
    .map((code) => code.trim().toUpperCase())
    .filter((code) => items.some((item) => item.code === code))
}

function Toggle({ item, on, onClick }: { item: CatalogItem; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      aria-label={`${on ? 'Remover' : 'Adicionar'} ${item.name} da lista`}
      className={cx(
        'inline-flex size-9 shrink-0 items-center justify-center rounded-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-violet-text',
        on ? 'bg-violet-1 text-white' : 'bg-white/[0.07] text-soft hover:bg-white/[0.14] hover:text-white',
      )}
    >
      {on ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
    </button>
  )
}

function ItemCard({ item, on, onToggle }: { item: CatalogItem; on: boolean; onToggle: () => void }) {
  // The card carries one line; the plan's own page carries the full scope.
  const plan = catalogPlans[item.code]
  const href = item.kind === 'site' ? `/catalogo/${item.code}` : null
  return (
    <Card as="article" id={item.code} className="flex scroll-mt-24 flex-col">
      <div className="relative aspect-square overflow-hidden bg-[#0b0614]">
        <img
          src={item.photo}
          alt={item.photoAlt}
          width={600}
          height={600}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-[19px] font-medium tracking-[-0.01em] text-white">
            {href ? (
              <Link
                href={href}
                className="inline-flex min-h-6 items-center rounded-[6px] transition-colors hover:text-violet-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-text"
              >
                {item.name}
              </Link>
            ) : (
              item.name
            )}
          </h3>
          <p className="shrink-0 text-right leading-tight">
            <span className="block text-[17px] font-medium text-white">{brl(item.price)}</span>
            <span className="block text-[11px] text-faint">valor de referência</span>
          </p>
        </div>
        <p className="text-[12px] tracking-[0.04em] text-faint tabular-nums">{item.code}</p>
        <p className="text-[14px] text-violet-text">{item.tagline}</p>
        {item.unit ? <p className="text-[13px] text-faint">{item.unit}</p> : null}
        <p className="text-pretty text-[15px] leading-[1.5] text-muted">{plan ? plan.summary : item.body}</p>
        <button
          type="button"
          onClick={onToggle}
          aria-pressed={on}
          className={cx(
            'mt-auto inline-flex h-11 items-center justify-center gap-2 self-start rounded-control px-4 pt-px text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-violet-text',
            on ? 'bg-violet-1 text-white' : 'bg-white/[0.07] text-soft hover:bg-white/[0.12] hover:text-white',
          )}
        >
          {on ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
          {on ? 'Na lista' : 'Adicionar à lista'}
        </button>
        <a
          href={whatsappUrl(itemMessage(item))}
          target="_blank"
          rel="noreferrer"
          onClick={() => counts('whatsapp', { origem: 'item', item: item.code })}
          className="inline-flex min-h-9 items-center gap-1.5 self-start rounded-[8px] text-[13px] text-muted transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-text"
        >
          <MessageCircle className="size-3.5" aria-hidden />
          {catalog.item.cta}
        </a>
        {href ? (
          <TextLink href={href} tone="muted" className="text-[13px]">
            {catalogDetail.open}
          </TextLink>
        ) : null}
      </div>
    </Card>
  )
}

/*
  Three questions, one suggestion. The steps of the answers add up to a level
  between 3 and 9, and each level points at one of the six plans — the
  first two share the Start, because the entry plan is the same answer.
*/
const suggested = ['INV-WEB-001', 'INV-WEB-001', 'INV-WEB-002', 'INV-WEB-003', 'INV-WEB-004', 'INV-WEB-005', 'INV-WEB-006']

/** The three answers carried in `?perfil=2,2,3`, so a result can be sent on. */
function answersFrom(search: string): Array<number | null> {
  const raw = new URLSearchParams(search).get('perfil')
  if (!raw) return [null, null, null]
  const parts = raw.split(',').map((value) => Number(value))
  return [0, 1, 2].map((i) => (parts[i] >= 1 && parts[i] <= 3 ? parts[i] : null))
}

function PlanFinder() {
  // A shared link opens on the answers it carries: whoever receives it sees the
  // same suggestion, instead of a blank questionnaire.
  const [answers, setAnswers] = useState<Array<number | null>>(() => answersFrom(window.location.search))
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef<number | undefined>(undefined)
  const done = answers.every((answer) => answer !== null)
  const level = answers.reduce<number>((sum, answer) => sum + (answer ?? 1), 0)
  const code = done ? suggested[level - 3] : null
  const plan = code ? catalog.items.find((item) => item.code === code) : undefined

  useEffect(() => {
    if (code) counts('recomendador', { plano: code })
  }, [code])

  // The address always reflects the answers, so the result is a link that can
  // be copied, bookmarked or sent on WhatsApp. It leaves `itens` alone: the
  // list above writes its own parameter in the same address.
  useEffect(() => {
    const url = new URL(window.location.href)
    if (done) url.searchParams.set('perfil', answers.map((answer) => answer ?? '').join(','))
    else url.searchParams.delete('perfil')
    if (url.search !== window.location.search) {
      window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash)
    }
  }, [answers, done])

  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      counts('recomendador', { acao: 'copiar' })
      window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 2400)
    } catch {
      // A browser that refuses the clipboard: the address is already in the
      // bar, so selecting it is the fallback instead of a silent failure.
      window.prompt(planFinder.share, window.location.href)
    }
  }

  return (
    <section aria-labelledby="finder-title" className="pb-16">
      <Container size="xl" className="grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="flex flex-col gap-2">
          <h2 id="finder-title" className="display text-[30px] sm:text-[40px]">
            <MorphText text={planFinder.title} />
          </h2>
          <p className="max-w-[520px] text-pretty text-[16px] leading-[1.55] text-muted">{planFinder.body}</p>
          <div className="mt-3 flex flex-col gap-5">
            {planFinder.questions.map((question, q) => (
              <ChoiceGroup
                key={question.q}
                legend={question.q}
                options={question.options.map((option, o) => ({ id: String(o + 1), label: option.label }))}
                value={answers[q] === null ? '' : String(answers[q])}
                onChange={(value) =>
                  setAnswers((prev) => prev.map((answer, i) => (i === q ? Number(value) : answer)))
                }
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 lg:sticky lg:top-24">
          {plan ? (
            <Card className="flex flex-col gap-3 p-6">
              <Eyebrow>{planFinder.resultTitle}</Eyebrow>
              <p className="text-[24px] font-medium tracking-[-0.02em] text-white">
                {plan.name} · <span className="tabular-nums">{brl(plan.price)}</span>
              </p>
              <p className="text-[14px] text-violet-text">{plan.tagline}</p>
              <p className="text-pretty text-[14px] leading-[1.5] text-muted">
                {catalogPlans[plan.code]?.summary ?? plan.body}
              </p>
              <p className="text-[13px] leading-[1.5] text-faint">{planFinder.resultBody}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <Link href={`/catalogo/${plan.code}`} className={buttonClass('primary', 'md')}>
                  {planFinder.open}
                </Link>
                <a
                  href={whatsappUrl(itemMessage(plan))}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => counts('whatsapp', { origem: 'recomendador', item: plan.code })}
                  className={buttonClass('secondary', 'md')}
                >
                  <MessageCircle className="size-4" aria-hidden />
                  {planFinder.whatsapp}
                </a>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                <button
                  type="button"
                  onClick={share}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-[8px] text-[13px] text-violet-text transition-colors hover:text-white"
                >
                  <Link2 className="size-3.5" aria-hidden />
                  {copied ? planFinder.shared : planFinder.share}
                </button>
                <button
                  type="button"
                  onClick={() => setAnswers([null, null, null])}
                  className="inline-flex min-h-11 items-center rounded-[8px] text-[13px] text-muted transition-colors hover:text-white"
                >
                  {planFinder.reset}
                </button>
              </div>
            </Card>
          ) : (
            <div className="rounded-card border border-white/15 bg-surface p-6">
              <p className="text-[13px] uppercase tracking-[0.08em] text-faint">{planFinder.eyebrow}</p>
              <p className="mt-2 text-[15px] leading-[1.55] text-muted">
                Responda as três perguntas ao lado para ver o plano sugerido e o preço do catálogo.
              </p>
            </div>
          )}
        </div>
      </Container>
    </section>
  )
}

export function Catalog() {
  const [picked, setPicked] = useStored<string[]>('catalog-list', [])
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const skipFirstWrite = useRef(new URLSearchParams(window.location.search).has('itens'))
  const items = catalog.items
  const sites = useMemo(() => items.filter((item) => item.kind === 'site'), [items])
  const selected = useMemo(() => items.filter((item) => picked.includes(item.code)), [items, picked])
  const total = selected.reduce((sum, item) => sum + item.price, 0)
  const toggle = (code: string) => setPicked((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]))

  // A shared link opens with the list it carries. Read once, from the address
  // the page was opened with: the effect below rewrites that address on every
  // change, so reacting to the search would have the two undoing each other.
  useEffect(() => {
    const codes = codesFrom(window.location.search, items)
    if (!codes) return
    setPicked((prev) => (prev.join(',') === codes.join(',') ? prev : codes))
  }, [items, setPicked])

  // The address always reflects the list, so it can be copied or bookmarked.
  // The first run leaves an address that arrived with `?itens=` alone: the list
  // read above is applied a moment later, and both writing and reading would
  // otherwise undo each other.
  useEffect(() => {
    if (skipFirstWrite.current) {
      skipFirstWrite.current = false
      return
    }
    const url = new URL(window.location.href)
    if (picked.length) url.searchParams.set('itens', picked.join(','))
    else url.searchParams.delete('itens')
    if (url.search !== window.location.search) {
      window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash)
    }
  }, [picked])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // No clipboard permission: the address bar already holds the list.
    }
  }

  const quoteHref = picked.length ? `/orcamento?itens=${picked.join(',')}` : cta.href

  return (
    <>
      <PageHeader
        eyebrow={catalog.eyebrow}
        title={catalog.title}
        body={catalog.body}
        tone="violet"
        aside={
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {catalog.notes.map((note) => (
              <Card key={note.title} className="p-5">
                <h2 className="text-[15px] font-medium text-white">{note.title}</h2>
                <p className="mt-1.5 text-pretty text-[14px] leading-[1.5] text-muted">{note.body}</p>
              </Card>
            ))}
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl('Olá! Vi o catálogo no site da Inovavexa Studio e gostaria de tirar uma dúvida sobre os planos.')}
            target="_blank"
            rel="noreferrer"
            className={buttonClass('secondary', 'md')}
          >
            <MessageCircle className="size-4" aria-hidden />
            Falar no WhatsApp
          </a>
          <Link href={quoteHref} className={buttonClass('ghost', 'md')}>
            {picked.length ? catalog.list.quote : cta.label}
          </Link>
        </div>
        <p className="mt-5 max-w-[560px] text-pretty text-[14px] leading-[1.55] text-faint">{catalog.simulation}</p>
      </PageHeader>

      <section aria-labelledby="intent-title" className="pb-14">
        <Container size="xl" className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h2 id="intent-title" className="display text-[30px] sm:text-[40px]">
              <MorphText text={catalogIntent.title} />
            </h2>
            <p className="max-w-[620px] text-pretty text-[16px] leading-[1.55] text-muted">{catalogIntent.body}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {catalogIntent.rows.map((row) => {
              const plan = items.find((item) => item.code === row.code)
              return (
                <li key={row.code} className="flex">
                  <Link
                    href={`/catalogo/${row.code}`}
                    className="flex w-full flex-col gap-1 rounded-card border border-white/15 bg-surface p-5 transition-colors hover:border-white/25 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-text"
                  >
                    <span className="text-[16px] font-medium text-white">{row.need}</span>
                    <span className="text-pretty text-[14px] leading-[1.45] text-muted">{row.note}</span>
                    <span className="mt-2 flex items-center justify-between gap-3 text-[13px] text-faint">
                      <span className="tabular-nums">{row.code}</span>
                      {plan ? <span className="tabular-nums text-soft">{brl(plan.price)}</span> : null}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>

      {catalog.groups.map((group) => {
        const groupItems = items.filter((item) => item.kind === (group.id === 'sites' ? 'site' : 'kit'))
        return (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-24 pb-14 first-of-type:pt-4">
            <Container size="xl" className="flex flex-col gap-7">
              <div className="flex flex-col gap-2 border-t border-white/10 pt-8">
                <h2 id={`${group.id}-title`} className="display text-[30px] sm:text-[40px]">
                  <MorphText text={group.title} />
                </h2>
                <p className="max-w-[620px] text-pretty text-[16px] leading-[1.55] text-muted">{group.body}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {groupItems.map((item, index) => (
                  <Reveal key={item.code} delay={Math.min(index, 3) * 0.04} className="flex">
                    <ItemCard item={item} on={picked.includes(item.code)} onToggle={() => toggle(item.code)} />
                  </Reveal>
                ))}
              </div>
            </Container>
          </section>
        )
      })}

      <section aria-labelledby="prices-title" className="pb-16">
        <Container size="xl" className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h2 id="prices-title" className="display text-[30px] sm:text-[40px]">
              <MorphText text={catalog.table.title} />
            </h2>
            <p className="max-w-[620px] text-pretty text-[16px] leading-[1.55] text-muted">{catalog.table.body}</p>
            <p className="max-w-[620px] text-pretty text-[14px] leading-[1.55] text-faint">{catalog.simulation}</p>
          </div>
          <div className="rounded-card border border-white/15 bg-surface">
            {/* Phones get rows instead of a table that would scroll sideways. */}
            <ul aria-label={catalog.table.title} className="divide-y divide-white/[0.08] sm:hidden">
              {items.map((item) => (
                <li key={item.code} className="flex items-center gap-3 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] text-white">{item.name}</p>
                    <p className="text-[12px] tracking-[0.04em] text-faint tabular-nums">{item.code}</p>
                    {item.unit ? <p className="text-[13px] text-muted">{item.unit}</p> : null}
                  </div>
                  <p className="shrink-0 text-[15px] tabular-nums text-white">{brl(item.price)}</p>
                  <Toggle item={item} on={picked.includes(item.code)} onClick={() => toggle(item.code)} />
                </li>
              ))}
            </ul>
            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <caption className="sr-only">{catalog.table.title}</caption>
                <thead>
                  <tr className="bg-white/[0.04] text-[12px] uppercase tracking-[0.06em] text-faint">
                    <th scope="col" className="px-5 py-3 font-medium">Item</th>
                    <th scope="col" className="px-5 py-3 font-medium">Código</th>
                    <th scope="col" className="px-5 py-3 font-medium">Quantidade</th>
                    <th scope="col" className="px-5 py-3 text-right font-medium">Valor</th>
                    <th scope="col" className="px-5 py-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.08] text-[15px]">
                  {items.map((item) => (
                    <tr key={item.code} className="align-middle">
                      <td className="px-5 py-3.5 text-white">{item.name}</td>
                      <td className="px-5 py-3.5 tabular-nums text-faint">{item.code}</td>
                      <td className="px-5 py-3.5 text-muted">{item.unit ?? '—'}</td>
                      <td className="px-5 py-3.5 text-right tabular-nums text-white">{brl(item.price)}</td>
                      <td className="px-3 py-2 text-right">
                        <Toggle item={item} on={picked.includes(item.code)} onClick={() => toggle(item.code)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-[13px] text-faint">{catalog.list.note}</p>
            <p className="text-[13px] text-faint">{catalog.list.share}</p>
          </div>
        </Container>
      </section>

      <PlanFinder />

      <section aria-labelledby="compare-title" className="pb-16">
        <Container size="xl" className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <h2 id="compare-title" className="display text-[30px] sm:text-[40px]">
              <MorphText text={catalogCompareTable.title} />
            </h2>
            <p className="max-w-[620px] text-pretty text-[16px] leading-[1.55] text-muted">{catalogCompareTable.body}</p>
            <p className="text-[13px] text-faint sm:hidden">{catalogCompareTable.scroll}</p>
          </div>
          <div className="overflow-x-auto rounded-card border border-white/15 bg-surface">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <caption className="sr-only">{catalogCompareTable.title}</caption>
              <thead>
                <tr className="bg-white/[0.04] text-[12px] uppercase tracking-[0.06em] text-faint">
                  <th scope="col" className="px-5 py-3 font-medium">
                    Recurso
                  </th>
                  {sites.map((site) => (
                    <th key={site.code} scope="col" className="px-4 py-3 font-medium">
                      <Link
                        href={`/catalogo/${site.code}`}
                        className="inline-flex min-h-6 items-center rounded-[6px] text-faint transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-text"
                      >
                        {site.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] text-[14px]">
                {catalogCompare.features.map((feature) => (
                  <tr key={feature.name}>
                    <th scope="row" className="px-5 py-3.5 text-left font-normal text-soft">
                      {feature.name}
                    </th>
                    {sites.map((site, i) => (
                      <td key={site.code} className="px-4 py-3.5 text-muted">
                        {feature.values[i] ?? '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[13px] leading-relaxed text-faint">{catalogDetail.compareNote}</p>
        </Container>
      </section>

      <div aria-hidden className={selected.length ? 'h-[calc(10rem+env(safe-area-inset-bottom))]' : 'h-0'} />

      <div
        className={cx(
          'no-print fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0a0512]/95 transition-transform duration-300',
          selected.length ? 'translate-y-0' : 'pointer-events-none translate-y-full',
        )}
        role="region"
        aria-label={catalog.list.title}
        aria-live="polite"
      >
        <Container
          size="xl"
          className="flex flex-col gap-3 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <p className="text-[15px] text-white">
              {selected.length} {selected.length === 1 ? 'item na lista' : 'itens na lista'}
            </p>
            <p className="truncate text-[13px] text-muted">
              {catalog.list.total}: <span className="tabular-nums text-white">{brl(total)}</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => setPicked([])} aria-label="Limpar a lista" className="max-sm:px-3.5">
              <X className="size-4" aria-hidden />
              <span className="max-sm:sr-only">Limpar</span>
            </Button>
            {/* Abaixo de 360 px a barra não cabe com os três botões; o endereço já leva a lista. */}
            <Button variant="ghost" onClick={copyLink} aria-label="Copiar o link com a lista" className="max-sm:px-3.5 max-[359px]:hidden">
              <Link2 className="size-4" aria-hidden />
              <span className="max-sm:sr-only">{copied ? 'Link copiado' : 'Copiar link'}</span>
            </Button>
            <span aria-live="polite" className="sr-only">
              {copied ? 'Link copiado' : ''}
            </span>
            <a
              href={whatsappUrl(message(selected))}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                counts('whatsapp', {
                  origem: 'lista',
                  itens: selected.length,
                  combinado: bothKinds(selected),
                })
              }
              className={buttonClass('primary', 'md', 'max-sm:px-4 max-sm:text-[14px] sm:h-[52px] sm:px-7 sm:text-[16px]')}
            >
              <MessageCircle className="size-4" aria-hidden />
              Enviar no WhatsApp
            </a>
          </div>
        </Container>
      </div>
    </>
  )
}
