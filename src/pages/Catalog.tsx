import { Check, Link2, MessageCircle, Plus, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

import { Button, buttonClass, TextLink } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { MorphText } from '../components/MorphText'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { catalog, catalogDetail, catalogPlans, cta } from '../content'
import type { CatalogItem } from '../content'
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

function message(items: CatalogItem[]) {
  const total = items.reduce((sum, item) => sum + item.price, 0)
  return [catalog.whatsappIntro, '', ...items.map(itemLine), '', `${catalog.list.total}: ${brl(total)}`].join('\n')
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
          <p className="shrink-0 text-[17px] font-medium text-white">{brl(item.price)}</p>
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

export function Catalog() {
  const [picked, setPicked] = useStored<string[]>('catalog-list', [])
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const skipFirstWrite = useRef(new URLSearchParams(window.location.search).has('itens'))
  const items = catalog.items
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
            href={whatsappUrl('Olá, Inovavexa Studio! Vi o catálogo no site e quero tirar uma dúvida.')}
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
      </PageHeader>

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

      <div aria-hidden className={selected.length ? 'h-[calc(10rem+env(safe-area-inset-bottom))]' : 'h-0'} />

      <div
        className={cx(
          'fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0a0512]/95 backdrop-blur-md transition-transform duration-300',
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
