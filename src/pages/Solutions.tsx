import { BrowserMockup } from '../components/BrowserMockup'
import { ButtonLink, TextLink } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { CheckList, Chip, Slider } from '../components/Controls'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/Typography'
import { solutions } from '../content'
import { cx } from '../lib/cx'
import { useStored } from '../lib/store'
import { Mission } from '../sections/Mission'
import type { PreviewVariant } from '../components/BrowserMockup'

const nf = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 })
const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

export function Solutions() {
  const calc = solutions.calculator
  const [projectId, setProjectId] = useStored('calc-project', calc.projects[0].id)
  const [pages, setPages] = useStored('calc-pages', 8)
  const project = calc.projects.find((p) => p.id === projectId) ?? calc.projects[0]
  const extra = Math.max(0, pages - calc.includedPages)
  const price = project.setup + extra * project.perPage
  const weeks = project.baseWeeks + Math.ceil(extra / 8)

  return (
    <>
      <PageHeader
        eyebrow={solutions.eyebrow}
        title={solutions.title}
        body={solutions.body}
        aside={
          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute inset-x-[10%] inset-y-[20%] -z-10 rounded-full bg-violet/30 blur-[70px]" aria-hidden />
            <BrowserMockup variant="loja" className="animate-float shadow-card" />
          </div>
        }
      />

      <section aria-label="Tipos de projeto" className="py-16 sm:py-24">
        <Container size="xl" className="flex flex-col gap-6">
          {solutions.segments.map((s, i) => (
            <Reveal key={s.id}>
              <Card id={s.id} tone={i === 1 ? 'steel' : 'plain'} as="article" className="grid scroll-mt-24 items-center gap-8 p-7 sm:p-10 lg:grid-cols-2 lg:p-14">
                <div className={cx('flex flex-col items-start gap-4', i % 2 === 1 && 'lg:order-2')}>
                  <h2 className="display text-[34px] sm:text-[44px]">{s.title}</h2>
                  <p className="max-w-[520px] text-pretty text-[17px] leading-[1.55] text-muted">{s.body}</p>
                  <CheckList items={s.points} className="mt-2" />
                  <TextLink href={`/orcamento?segment=${s.id}`} className="mt-2">
                    Pedir uma proposta
                  </TextLink>
                </div>
                <div className="relative flex items-center justify-center rounded-[24px] bg-[#0d0718] p-5 ring-1 ring-inset ring-white/10 sm:p-8">
                  <div className="absolute inset-[18%] -z-0 rounded-full bg-violet/20 blur-[50px]" aria-hidden />
                  <BrowserMockup variant={s.id as PreviewVariant} className="relative w-full max-w-[360px]" />
                </div>
              </Card>
            </Reveal>
          ))}
        </Container>
      </section>

      <section id="simulador" aria-labelledby="calc-title" className="scroll-mt-20 py-16 sm:py-24">
        <Container size="xl">
          <Reveal>
            <SectionHeading id="calc-title" title={calc.title} body={calc.body} size="md" />
          </Reveal>
          <Card className="mt-12 grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1fr]">
            <div className="flex flex-col gap-8">
              <fieldset>
                <legend className="mb-3 text-[14px] text-muted">Tipo de projeto</legend>
                <div className="flex flex-wrap gap-2">
                  {calc.projects.map((p) => (
                    <Chip key={p.id} selected={p.id === project.id} onClick={() => setProjectId(p.id)}>
                      {p.label}
                    </Chip>
                  ))}
                </div>
              </fieldset>
              <Slider label="Páginas ou telas" value={pages} min={1} max={40} step={1} onChange={setPages} format={(n) => `${n}`} />
              <p className="text-[13px] leading-relaxed text-faint">
                Inclui {calc.includedPages} páginas, design sob medida, desenvolvimento, SEO básico e {calc.supportHours} horas de suporte. Valores de referência para 2026; a proposta final depende do escopo.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <dl className="grid grid-cols-2 gap-3" aria-live="polite">
                {[
                  { label: 'Investimento estimado', value: brl.format(price) },
                  { label: 'Prazo estimado', value: `${weeks} semanas` },
                  { label: 'Páginas no projeto', value: nf.format(pages) },
                  { label: 'Suporte incluso', value: `${calc.supportHours} h` },
                ].map((r, i) => (
                  <div key={r.label} className={cx('depth relative flex flex-col justify-between gap-6 rounded-[22px] p-5', i === 0 ? 'bg-[linear-gradient(160deg,#7c3aed,#3b0d6e)]' : 'bg-surface-2')}>
                    <dt className={cx('text-[14px]', i === 0 ? 'text-white/85' : 'text-muted')}>{r.label}</dt>
                    <dd className="text-[26px] font-medium tabular-nums tracking-[-0.03em] sm:text-[32px]">{r.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-violet/10 p-5">
                <p className="text-[15px] text-soft">Gostou da faixa? Envie o briefing para fecharmos o escopo.</p>
                <ButtonLink href="/orcamento" size="sm">
                  Pedir orçamento
                </ButtonLink>
              </div>
            </div>
          </Card>
        </Container>
      </section>

      <Mission />
    </>
  )
}
