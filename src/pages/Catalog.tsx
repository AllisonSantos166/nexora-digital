import { Check, MessageCircle, Plus, X } from 'lucide-react'
import { useMemo } from 'react'

import { Button, buttonClass } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { catalog } from '../content'
import type { CatalogItem } from '../content'
import { cx } from '../lib/cx'
import { useStored } from '../lib/store'
import { whatsappUrl } from '../lib/whatsapp'

/*
  The catalog is text and photos only: no shop, no cart, no payment. A visitor
  marks the items they want, the list is kept in this device and the button
  hands the whole thing to WhatsApp, already written.
*/

const brl = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

function message(items: CatalogItem[]) {
  const total = items.reduce((sum, item) => sum + item.price, 0)
  return [
    catalog.whatsappIntro,
    '',
    ...items.map((item) => `• ${item.name} (${item.code})${item.unit ? ` — ${item.unit}` : ''} — ${brl(item.price)}`),
    '',
    `${catalog.list.total}: ${brl(total)}`,
  ].join('\n')
}

function ItemCard({ item, on, onToggle }: { item: CatalogItem; on: boolean; onToggle: () => void }) {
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
        {item.highlight ? (
          <span className="absolute left-3 top-3 rounded-full bg-violet-1 px-3 py-1 text-[12px] font-medium text-white shadow-[0_8px_20px_-10px_rgb(124_58_237/0.9)]">
            Mais recomendado
          </span>
        ) : null}
        <span className="absolute right-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] text-white/75">{item.code}</span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-[19px] font-medium tracking-[-0.01em] text-white">{item.name}</h3>
          <p className="shrink-0 text-[17px] font-medium text-white">{brl(item.price)}</p>
        </div>
        <p className="text-[14px] text-violet-text">{item.tagline}</p>
        {item.unit ? <p className="text-[13px] text-faint">{item.unit}</p> : null}
        <p className="text-pretty text-[15px] leading-[1.5] text-muted">{item.body}</p>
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
      </div>
    </Card>
  )
}

export function Catalog() {
  const [picked, setPicked] = useStored<string[]>('catalog-list', [])
  const items = catalog.items
  const selected = useMemo(() => items.filter((item) => picked.includes(item.code)), [items, picked])
  const total = selected.reduce((sum, item) => sum + item.price, 0)
  const toggle = (code: string) => setPicked((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]))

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
        <a
          href={whatsappUrl('Olá, Inovavexa Studio! Vi o catálogo no site e quero tirar uma dúvida.')}
          target="_blank"
          rel="noreferrer"
          className={buttonClass('secondary', 'md', 'mt-1')}
        >
          <MessageCircle className="size-4" aria-hidden />
          Falar no WhatsApp
        </a>
      </PageHeader>

      {catalog.groups.map((group) => {
        const groupItems = items.filter((item) => item.kind === (group.id === 'sites' ? 'site' : 'kit'))
        return (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-24 pb-14 first-of-type:pt-4">
            <Container size="xl" className="flex flex-col gap-7">
              <div className="flex flex-col gap-2 border-t border-white/10 pt-8">
                <h2 id={`${group.id}-title`} className="display text-[30px] sm:text-[40px]">
                  {group.title}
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
              {catalog.table.title}
            </h2>
            <p className="max-w-[620px] text-pretty text-[16px] leading-[1.55] text-muted">{catalog.table.body}</p>
          </div>
          <div className="overflow-x-auto rounded-card border border-white/10 bg-surface">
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
                {items.map((item) => {
                  const on = picked.includes(item.code)
                  return (
                    <tr key={item.code} className="align-middle">
                      <td className="px-5 py-3.5 text-white">{item.name}</td>
                      <td className="px-5 py-3.5 tabular-nums text-faint">{item.code}</td>
                      <td className="px-5 py-3.5 text-muted">{item.unit ?? '—'}</td>
                      <td className="px-5 py-3.5 text-right tabular-nums text-white">{brl(item.price)}</td>
                      <td className="px-3 py-2 text-right">
                        <button
                          type="button"
                          onClick={() => toggle(item.code)}
                          aria-pressed={on}
                          aria-label={`${on ? 'Remover' : 'Adicionar'} ${item.name} da lista`}
                          className={cx(
                            'inline-flex size-9 items-center justify-center rounded-[12px] transition-colors',
                            on ? 'bg-violet-1 text-white' : 'bg-white/[0.07] text-soft hover:bg-white/[0.14] hover:text-white',
                          )}
                        >
                          {on ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="text-[13px] text-faint">{catalog.list.note}</p>
        </Container>
      </section>

      <div aria-hidden className={selected.length ? 'h-40' : 'h-0'} />

      <div
        className={cx(
          'fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0a0512]/95 backdrop-blur-md transition-transform duration-300',
          selected.length ? 'translate-y-0' : 'pointer-events-none translate-y-full',
        )}
        role="region"
        aria-label={catalog.list.title}
        aria-live="polite"
      >
        <Container size="xl" className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[15px] text-white">
              {selected.length} {selected.length === 1 ? 'item na lista' : 'itens na lista'}
            </p>
            <p className="truncate text-[13px] text-muted">
              {catalog.list.total}: <span className="tabular-nums text-white">{brl(total)}</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => setPicked([])} aria-label="Limpar a lista">
              <X className="size-4" aria-hidden />
              Limpar
            </Button>
            <a href={whatsappUrl(message(selected))} target="_blank" rel="noreferrer" className={buttonClass('primary', 'lg')}>
              <MessageCircle className="size-4" aria-hidden />
              Enviar no WhatsApp
            </a>
          </div>
        </Container>
      </div>
    </>
  )
}
