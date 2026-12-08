import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'

import { BrowserMockup } from '../components/BrowserMockup'
import { ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { MorphText } from '../components/MorphText'
import { Reveal } from '../components/Reveal'
import { Eyebrow, SectionHeading } from '../components/Typography'
import { howSiteWorks, legalDocs, services } from '../content'
import { cx } from '../lib/cx'
import { Milestones } from '../sections/Milestones'
import { Mission } from '../sections/Mission'

/*
  The explainer for the visitor who has never hired a site: what a site is made
  of, what a domain is, what "código próprio" means and what is left for the
  client to do. Written for someone who runs a hot dog stand, not for a
  developer.
*/
function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="scroll-mt-20 py-20 sm:py-24">
      <Container size="xl">
        <Reveal>
          <div className="depth relative overflow-hidden rounded-panel border border-white/12 bg-[#0a0512]/55 p-7 sm:p-10">
            <div
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_15%_0%,rgba(139,92,246,0.16),transparent_70%)]"
              aria-hidden
            />
            <Eyebrow>{howSiteWorks.eyebrow}</Eyebrow>
            <h2 id="how-title" className="display mt-4 text-balance text-[28px] sm:text-[36px]">
              {howSiteWorks.title}
            </h2>
            <p className="mt-4 max-w-[680px] text-pretty text-[16px] leading-[1.6] text-muted">{howSiteWorks.body}</p>

            <ol className="mt-9 grid gap-x-10 gap-y-7 md:grid-cols-2">
              {howSiteWorks.items.map((item, i) => (
                <li key={item.title} className="flex gap-4 border-t border-white/10 pt-5">
                  <span className="mt-0.5 text-[13px] font-medium tabular-nums text-violet-text/80">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-medium tracking-[-0.01em] text-white">{item.title}</h3>
                    <p className="mt-1.5 text-pretty text-[15px] leading-[1.6] text-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-9 flex flex-col gap-4 rounded-card bg-white/[0.04] p-6 ring-1 ring-inset ring-white/10 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-[560px]">
                <p className="text-[16px] font-medium text-white">{howSiteWorks.note.title}</p>
                <p className="mt-1 text-pretty text-[15px] leading-[1.55] text-muted">{howSiteWorks.note.body}</p>
              </div>
              <ButtonLink href={howSiteWorks.note.href} variant="secondary" className="shrink-0">
                {howSiteWorks.note.cta}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export function Services() {
  const [active, setActive] = useState(services.parts[0].id)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const part = services.parts.find((p) => p.id === active)!

  // Arrow keys move between parts, as in any tab list.
  const onKey = (e: KeyboardEvent, i: number) => {
    const n = services.parts.length
    const next = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1
    if (next < 0) return
    e.preventDefault()
    setActive(services.parts[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <>
      <PageHeader
        eyebrow={services.eyebrow}
        title={services.title}
        body={services.body}
        aside={
          <div className="relative mx-auto max-w-[520px]">
            <div className="absolute inset-[18%] -z-10 rounded-full bg-[radial-gradient(circle,rgb(139_92_246/0.28),transparent_70%)]" aria-hidden />
            <BrowserMockup variant="institutional" className="shadow-card" />
          </div>
        }
      >
        <ButtonLink href="#explore" variant="secondary" className="mt-2">
          Ver o que está incluso
        </ButtonLink>
      </PageHeader>

      <section id="explore" aria-labelledby="explore-title" className="scroll-mt-20 py-20 sm:py-28">
        <Container size="xl">
          <Reveal>
            <SectionHeading id="explore-title" title="O que fazemos em cada projeto" body="Selecione uma etapa para ver o que entra na entrega." size="md" />
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <Card tone="indigo" className="relative aspect-[4/3.4] lg:aspect-auto lg:min-h-[520px]">
              <BrowserMockup label="" className="absolute inset-x-[7%] top-[10%] w-[86%] shadow-card" />
              {services.parts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActive(p.id)}
                  tabIndex={-1}
                  aria-hidden
                  className="group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center"
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                >
                  <span className={cx('round absolute size-11 rounded-full transition-colors', p.id === active ? 'bg-white/25' : 'bg-white/10 group-hover:bg-white/20')} />
                  <span className={cx('round relative size-3.5 rounded-full ring-2 ring-white transition-colors', p.id === active ? 'bg-violet-2' : 'bg-violet-3')} />
                </button>
              ))}
            </Card>
            <div className="flex flex-col gap-4">
              <div role="tablist" aria-label="Etapas do projeto" aria-orientation="vertical" className="flex flex-col gap-2">
                {services.parts.map((p, i) => (
                  <button
                    key={p.id}
                    ref={(el) => {
                      tabs.current[i] = el
                    }}
                    role="tab"
                    id={`tab-${p.id}`}
                    aria-selected={p.id === active}
                    aria-controls="part-panel"
                    tabIndex={p.id === active ? 0 : -1}
                    onClick={() => setActive(p.id)}
                    onKeyDown={(e) => onKey(e, i)}
                    className={cx(
                      'flex min-h-14 items-center justify-between gap-4 rounded-[18px] px-5 text-left text-[16px] font-medium transition-colors',
                      p.id === active ? 'bg-white text-black' : 'bg-surface text-soft ring-1 ring-inset ring-white/10 hover:bg-surface-2 hover:text-white',
                    )}
                  >
                    {p.name}
                    <span className={cx('text-[13px] font-normal', p.id === active ? 'text-black/60' : 'text-faint')}>{p.spec}</span>
                  </button>
                ))}
              </div>
              <div id="part-panel" role="tabpanel" aria-labelledby={`tab-${part.id}`} className="depth relative min-h-[180px] rounded-card bg-surface p-6">
                <div>
                  <MorphText as="p" text={part.spec} className="text-[14px] font-medium text-violet-text" />
                  <MorphText as="h3" text={part.name} delay={40} className="mt-2 text-[22px] font-medium tracking-[-0.02em]" />
                  <MorphText as="p" text={part.body} delay={90} className="mt-2 text-pretty text-[16px] leading-[1.55] text-muted" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="scope-title" className="py-20 sm:py-24">
        <Container size="xl">
          <Reveal>
            <SectionHeading id="scope-title" title={services.scope.title} body={services.scope.body} size="md" />
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {services.scope.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 0.06}>
                <Card className="h-full p-7">
                  <span className="text-[14px] font-medium tabular-nums text-faint">0{i + 1}</span>
                  <h3 className="mt-6 text-[20px] font-medium tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-2 text-pretty text-[16px] leading-[1.55] text-muted">{item.body}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="legal-title" className="py-20 sm:py-24">
        <Container size="xl">
          <Reveal>
            <div className="depth relative overflow-hidden rounded-panel border border-white/12 bg-[#0a0512]/55 p-7 sm:p-10">
              <div
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_85%_0%,rgba(139,92,246,0.16),transparent_70%)]"
                aria-hidden
              />
              <Eyebrow>{legalDocs.eyebrow}</Eyebrow>
              <h2 id="legal-title" className="display mt-4 text-balance text-[26px] sm:text-[34px]">
                {legalDocs.title}
              </h2>
              <p className="mt-4 max-w-[680px] text-pretty text-[16px] leading-[1.6] text-muted">{legalDocs.body}</p>
              <ul className="mt-9 grid gap-4 md:grid-cols-3">
                {legalDocs.items.map((item, i) => (
                  <li key={item.title} className="rounded-card bg-white/[0.04] p-6 ring-1 ring-inset ring-white/10">
                    <span className="text-[13px] font-medium tabular-nums text-violet-text/80">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-3 text-[17px] font-medium tracking-[-0.01em] text-white">{item.title}</h3>
                    <p className="mt-1.5 text-pretty text-[15px] leading-[1.55] text-muted">{item.body}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-[760px] text-pretty text-[15px] leading-[1.55] text-faint">{legalDocs.note}</p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="principles-title" className="py-20 sm:py-24">
        <Container size="xl">
          <Reveal>
            <SectionHeading id="principles-title" title="Nosso método de trabalho" size="md" />
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {services.principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.06}>
                <Card className="h-full p-7">
                  <span className="text-[14px] font-medium tabular-nums text-faint">0{i + 1}</span>
                  <h3 className="mt-6 text-[20px] font-medium tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 text-pretty text-[16px] leading-[1.55] text-muted">{p.body}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <HowItWorks />
      <Milestones />
      <Mission />
    </>
  )
}
