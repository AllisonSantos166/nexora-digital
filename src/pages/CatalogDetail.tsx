import { ArrowRight, CalendarClock, Check, ChevronLeft, MessageCircle, Minus, Plus, Printer } from 'lucide-react'
import { useEffect } from 'react'

import { Button, buttonClass } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { CheckList } from '../components/Controls'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Eyebrow } from '../components/Typography'
import { catalog, catalogCompare, catalogDetail, catalogPlans, contactInfo, planFaq } from '../content'
import type { CatalogItem } from '../content'
import { counts } from '../lib/analytics'
import { cx } from '../lib/cx'
import { Link } from '../lib/router'
import { whatsappUrl } from '../lib/whatsapp'

/*
  One plan on its own: the exact scope that the catalog card only summarizes.
  Who it is for, what is included, what changes on the next tier and how the six
  compare. It reads the item by its code, so the page works from a link, a
  reload or a message.
*/

const brl = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

const message = (item: CatalogItem) =>
  [catalog.item.intro, '', `• ${item.name} (${item.code}) — ${brl(item.price)}`, '', 'Gostaria de conhecer o escopo detalhado, o prazo de entrega e as condições deste plano.'].join(
    '\n',
  )

/*
  The printed proposal. On paper the page is not the site: it is a document
  with every section written out — the scope, all six plans compared and the
  answers open — instead of a screenshot of a layout that fits a screen.
*/
function PrintProposal({
  item,
  plan,
  faq,
}: {
  item: CatalogItem
  plan?: (typeof catalogPlans)[string]
  faq?: { q: string; a: string }[]
}) {
  const sites = catalog.items.filter((i) => i.kind === 'site')
  const others = sites.filter((i) => i.code !== item.code)
  return (
    <article className="proposal hidden print:block">
      <p className="proposal-eyebrow">Proposta · Inovavexa Studio</p>
      <h1>{item.name}</h1>
      <p className="proposal-lead">
        {item.code} · {catalogDetail.price} {brl(item.price)}
        {item.unit ? ` · ${item.unit}` : ''} · {item.tagline}
      </p>

      <h2>{catalogDetail.forWho}</h2>
      <p>{plan?.forWho}</p>
      <h2>{catalogDetail.objective}</h2>
      <p>{plan?.objective}</p>
      <h2>{catalogDetail.upgrade}</h2>
      <p>{plan?.upgrade}</p>

      <h2>{catalogDetail.includes}</h2>
      <ul>
        {(plan?.includes ?? []).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      <h2>{catalogDetail.compareTitle}</h2>
      <p>{catalogDetail.compareBody}</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Recurso</th>
            {sites.map((s) => (
              <th key={s.code} scope="col">
                {s.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {catalogCompare.features.map((f) => (
            <tr key={f.name}>
              <th scope="row">{f.name}</th>
              {sites.map((s, i) => (
                <td key={s.code}>{f.values[i] ?? '—'}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Os outros planos de site</h2>
      <ul>
        {others.map((o) => (
          <li key={o.code}>
            <strong>{o.name}</strong> ({o.code}) — {brl(o.price)}
            {o.unit ? ` ${o.unit}` : ''}. {catalogPlans[o.code]?.summary}
          </li>
        ))}
      </ul>

      <h2>{catalogDetail.excludesTitle}</h2>
      <ul>
        {catalogDetail.excludes.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      <h2>{catalogDetail.deadline}</h2>
      <p>
        {plan?.deadline}. {catalogDetail.deadlineNote}
      </p>

      <h2>{catalogDetail.price}</h2>
      <p>{catalogDetail.validity}</p>

      {faq && faq.length ? (
        <>
          <h2>{catalogDetail.faqTitle}</h2>
          <dl>
            {faq.map((entry) => (
              <div key={entry.q}>
                <dt>{entry.q}</dt>
                <dd>{entry.a}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : null}

      <h2>Próximo passo</h2>
      <p>
        WhatsApp {contactInfo.phone} — {contactInfo.whatsapp}
      </p>
      <p>Comercial: {contactInfo.email}</p>
      <p>Suporte: {contactInfo.supportEmail}</p>
    </article>
  )
}

function Missing() {
  return (
    <section aria-labelledby="missing-title" className="pb-24 pt-36 sm:pt-44">
      <Container size="md" className="flex flex-col items-start gap-5">
        <Eyebrow>{catalog.eyebrow}</Eyebrow>
        <h1 id="missing-title" className="display text-[40px] sm:text-[52px]">
          {catalogDetail.notFoundTitle}
        </h1>
        <p className="max-w-[520px] text-pretty text-[17px] leading-[1.55] text-muted">{catalogDetail.notFoundBody}</p>
        <Link href="/catalogo" className={buttonClass('primary', 'md', 'mt-1')}>
          <ChevronLeft className="size-4" aria-hidden />
          {catalogDetail.all}
        </Link>
      </Container>
    </section>
  )
}

export function CatalogDetail({ slug }: { slug?: string }) {
  const code = (slug ?? '').trim().toUpperCase()
  const item = catalog.items.find((i) => i.code === code)

  // One count per plan opened, so the catalog shows which plans people read.
  useEffect(() => {
    if (item) counts('plano', { plano: item.code })
  }, [item])

  if (!item) return <Missing />

  const plan = catalogPlans[item.code]
  const faq = planFaq[item.code]
  const sites = catalog.items.filter((i) => i.kind === 'site')
  const index = sites.findIndex((i) => i.code === item.code)
  const next = index >= 0 ? sites[index + 1] : undefined

  return (
    <>
      {/* On paper only the proposal is printed: the site's own layout would
          print cropped screens, with nothing below the fold. */}
      <div className="print:hidden">
      <PageHeader
        eyebrow={`${catalog.eyebrow} · ${item.code}`}
        title={item.name}
        body={item.body}
        tone="violet"
        aside={
          <Card tone="steel" className="flex flex-col">
            {/* The art is a preview, not part of the proposal: it is not printed. */}
            <div className="no-print relative aspect-[4/3] overflow-hidden bg-[#0b0614]">
              <img
                src={item.photo}
                alt={item.photoAlt}
                width={600}
                height={450}
                loading="eager"
                decoding="async"
                className="size-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-1 p-5">
              <p className="text-[13px] text-faint">{catalogDetail.price}</p>
              <p className="text-[28px] font-medium tabular-nums tracking-[-0.02em] text-white">{brl(item.price)}</p>
              {item.unit ? <p className="text-[13px] text-faint">{item.unit}</p> : null}
              {plan ? <p className="mt-1 text-[14px] text-violet-text">{item.tagline}</p> : null}
              {plan ? (
                <p className="mt-2 flex items-center gap-1.5 text-[13px] text-faint">
                  <CalendarClock className="size-3.5 shrink-0 text-violet-text" aria-hidden />
                  {catalogDetail.deadline}: {plan.deadline}
                </p>
              ) : null}
            </div>
          </Card>
        }
      >
        <div className="no-print flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl(message(item))}
            target="_blank"
            rel="noreferrer"
            onClick={() => counts('whatsapp', { origem: 'plano', item: item.code })}
            className={buttonClass('secondary', 'md')}
          >
            <MessageCircle className="size-4" aria-hidden />
            {catalog.item.cta}
          </a>
          <Button variant="ghost" size="md" onClick={() => window.print()}>
            <Printer className="size-4" aria-hidden />
            {catalogDetail.print}
          </Button>
          <Link href="/catalogo" className={buttonClass('ghost', 'md')}>
            <ChevronLeft className="size-4" aria-hidden />
            {catalogDetail.back}
          </Link>
        </div>
      </PageHeader>

      {plan ? (
        <>
          <section aria-labelledby="includes-title" className="pb-6">
            <Container size="xl" className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
              <Reveal className="flex">
                <Card className="flex w-full flex-col gap-5 p-6 sm:p-7">
                  <div className="flex flex-col gap-2">
                    <Eyebrow>{catalogDetail.forWho}</Eyebrow>
                    <p className="text-pretty text-[17px] leading-[1.55] text-soft">{plan.forWho}</p>
                  </div>
                  <div className="flex flex-col gap-2 border-t border-white/10 pt-5">
                    <Eyebrow>{catalogDetail.objective}</Eyebrow>
                    <p className="text-pretty text-[16px] leading-[1.55] text-muted">{plan.objective}</p>
                  </div>
                  <div className="flex flex-col gap-2 border-t border-white/10 pt-5">
                    <Eyebrow>{catalogDetail.upgrade}</Eyebrow>
                    <p className="text-pretty text-[16px] leading-[1.55] text-muted">{plan.upgrade}</p>
                  </div>
                </Card>
              </Reveal>
              <Reveal delay={0.08} className="flex">
                <Card className="flex w-full flex-col gap-5 p-6 sm:p-7">
                  <h2 id="includes-title" className="text-[19px] font-medium text-white">
                    {catalogDetail.includes}
                  </h2>
                  <CheckList items={plan.includes} />
                </Card>
              </Reveal>
            </Container>
          </section>

          <section aria-labelledby="compare-title" className="pb-14 pt-10">
            <Container size="xl" className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <h2 id="compare-title" className="display text-[30px] sm:text-[40px]">
                  {catalogDetail.compareTitle}
                </h2>
                <p className="max-w-[660px] text-pretty text-[16px] leading-[1.55] text-muted">{catalogDetail.compareBody}</p>
                <p className="text-[13px] text-faint sm:hidden">{catalogDetail.compareScroll}</p>
              </div>
              <div className="overflow-x-auto rounded-card border border-white/15 bg-surface">
                <table className="w-full min-w-[700px] border-collapse text-left">
                  <caption className="sr-only">{catalogDetail.compareTitle}</caption>
                  <thead>
                    <tr className="bg-white/[0.04] text-[12px] uppercase tracking-[0.06em] text-faint">
                      <th scope="col" className="px-5 py-3 font-medium">
                        Recurso
                      </th>
                      {sites.map((s) => (
                        <th
                          key={s.code}
                          scope="col"
                          aria-current={s.code === item.code ? 'true' : undefined}
                          className={cx('px-4 py-3 font-medium', s.code === item.code ? 'text-white' : 'text-faint')}
                        >
                          {s.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.08] text-[14px]">
                    {catalogCompare.features.map((f) => (
                      <tr key={f.name}>
                        <th scope="row" className="px-5 py-3.5 text-left font-normal text-soft">
                          {f.name}
                        </th>
                        {sites.map((s, i) => (
                          <td
                            key={s.code}
                            className={cx(
                              'px-4 py-3.5',
                              s.code === item.code ? 'bg-violet-1/[0.12] font-medium text-white' : 'text-muted',
                            )}
                          >
                            {f.values[i] ?? '—'}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="flex items-start gap-2 text-[13px] leading-relaxed text-faint">
                <Check className="mt-0.5 size-3.5 shrink-0 text-violet-text" aria-hidden />
                {catalogDetail.compareNote}
              </p>
            </Container>
          </section>

          <section aria-labelledby="excludes-title" className="pb-14">
            <Container size="xl">
              <Reveal className="flex">
                <Card className="flex w-full flex-col gap-6 p-6 sm:p-7 lg:flex-row lg:gap-10">
                  <div className="flex flex-1 flex-col gap-4">
                    <h2 id="excludes-title" className="text-[19px] font-medium text-white">
                      {catalogDetail.excludesTitle}
                    </h2>
                    <ul className="flex flex-col gap-3">
                      {catalogDetail.excludes.map((line) => (
                        <li key={line} className="flex items-start gap-3 text-[15px] leading-[1.5] text-muted">
                          <Minus className="mt-1 size-4 shrink-0 text-faint" aria-hidden />
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex max-w-[380px] flex-col gap-2 border-t border-white/10 pt-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                    <Eyebrow>{catalogDetail.price}</Eyebrow>
                    <p className="text-pretty text-[15px] leading-[1.55] text-soft">{catalogDetail.validity}</p>
                    <p className="mt-2 text-[13px] leading-[1.5] text-faint">{catalogDetail.deadlineNote}</p>
                  </div>
                </Card>
              </Reveal>
            </Container>
          </section>

          {faq && faq.length ? (
            <section aria-labelledby="plan-faq-title" className="pb-16">
              <Container size="lg" className="flex flex-col gap-5">
                <h2 id="plan-faq-title" className="display text-[28px] sm:text-[36px]">
                  {catalogDetail.faqTitle}
                </h2>
                <ul className="border-t border-white/[0.09]">
                  {faq.map((entry) => (
                    <li key={entry.q} className="border-b border-white/[0.09]">
                      <details className="group">
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[17px] font-medium text-white marker:content-none [&::-webkit-details-marker]:hidden">
                          {entry.q}
                          <Plus
                            className="mt-0.5 size-5 shrink-0 text-violet-text transition-transform duration-300 group-open:rotate-45"
                            aria-hidden
                          />
                        </summary>
                        <p className="max-w-[640px] pb-6 text-pretty text-[15px] leading-[1.6] text-muted">{entry.a}</p>
                      </details>
                    </li>
                  ))}
                </ul>
              </Container>
            </section>
          ) : null}
        </>
      ) : null}

      {next ? (
        <section aria-labelledby="next-title" className="pb-20">
          <Container size="xl">
            <Card className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="min-w-0">
                <p className="text-[13px] text-faint">{catalogDetail.next}</p>
                <h2 id="next-title" className="mt-1 text-[21px] font-medium text-white">
                  {next.name} · <span className="tabular-nums">{brl(next.price)}</span>
                </h2>
                <p className="mt-1 text-[14px] text-muted">{next.tagline}</p>
              </div>
              <Link href={`/catalogo/${next.code}`} className={buttonClass('secondary', 'md', 'shrink-0')}>
                {catalogDetail.openNext}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Card>
          </Container>
        </section>
      ) : null}
      </div>
      <PrintProposal item={item} plan={plan} faq={faq} />
    </>
  )
}
