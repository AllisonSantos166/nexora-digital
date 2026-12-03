import { ArrowRight, Check, ChevronLeft, MessageCircle } from 'lucide-react'

import { buttonClass } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { CheckList } from '../components/Controls'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { Eyebrow } from '../components/Typography'
import { catalog, catalogCompare, catalogDetail, catalogPlans } from '../content'
import type { CatalogItem } from '../content'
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
  [catalog.item.intro, '', `• ${item.name} (${item.code}) — ${brl(item.price)}`, '', 'Quero saber o escopo e o prazo deste plano.'].join(
    '\n',
  )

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
  const item = catalog.items.find((i) => i.code === (slug ?? '').trim().toUpperCase())
  if (!item) return <Missing />

  const plan = catalogPlans[item.code]
  const sites = catalog.items.filter((i) => i.kind === 'site')
  const index = sites.findIndex((i) => i.code === item.code)
  const next = index >= 0 ? sites[index + 1] : undefined

  return (
    <>
      <PageHeader
        eyebrow={`${catalog.eyebrow} · ${item.code}`}
        title={item.name}
        body={item.body}
        tone="violet"
        aside={
          <Card tone="steel" className="flex flex-col">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#0b0614]">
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
            </div>
          </Card>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl(message(item))}
            target="_blank"
            rel="noreferrer"
            className={buttonClass('secondary', 'md')}
          >
            <MessageCircle className="size-4" aria-hidden />
            {catalog.item.cta}
          </a>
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
    </>
  )
}
