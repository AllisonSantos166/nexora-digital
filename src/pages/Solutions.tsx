import { BrowserMockup } from '../components/BrowserMockup'
import { ButtonLink, TextLink } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { CheckList } from '../components/Controls'
import { PageHeader } from '../components/PageHeader'
import { SectionHeading } from '../components/Typography'
import { Reveal } from '../components/Reveal'
import { solutions } from '../content'
import { cx } from '../lib/cx'
import { Mission } from '../sections/Mission'
import type { PreviewVariant } from '../components/BrowserMockup'
import type { Segment } from '../content'

const preview: Record<Segment, PreviewVariant> = {
  institucional: 'institutional',
  landing: 'landing',
  catalogo: 'app',
}

export function Solutions() {
  return (
    <>
      <PageHeader
        eyebrow={solutions.eyebrow}
        title={solutions.title}
        body={solutions.body}
        aside={
          <div className="relative mx-auto w-full max-w-[500px]">
            <div className="absolute inset-x-[16%] inset-y-[24%] -z-10 rounded-full bg-[radial-gradient(circle,rgb(139_92_246/0.28),transparent_70%)]" aria-hidden />
            <BrowserMockup variant="landing" className="shadow-card" />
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
                  <div className="absolute inset-[22%] -z-0 rounded-full bg-violet/[0.11] blur-xl" aria-hidden />
                  <BrowserMockup variant={preview[s.id]} className="relative w-full max-w-[360px]" />
                </div>
              </Card>
            </Reveal>
          ))}
        </Container>
      </section>

      <section aria-labelledby="applications-title" className="py-6 sm:py-10">
        <Container size="xl">
          <Reveal>
            <SectionHeading
              id="applications-title"
              eyebrow={solutions.applications.eyebrow}
              title={solutions.applications.title}
              body={solutions.applications.body}
              size="md"
            />
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.applications.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 0.04}>
                <Card className="h-full p-6">
                  <span className="text-[13px] font-medium tabular-nums text-faint">0{i + 1}</span>
                  <h3 className="mt-4 text-[19px] font-medium tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-2 text-pretty text-[15px] leading-[1.55] text-muted">{item.body}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-label="Como funciona a entrega" className="pb-16 pt-10">
        <Container size="xl" className="grid gap-4 lg:grid-cols-2">
          <Card className="p-7 sm:p-9">
            <h2 className="text-[24px] font-medium tracking-[-0.02em]">{solutions.plan.title}</h2>
            <p className="mt-3 text-pretty text-[16px] leading-[1.55] text-muted">{solutions.plan.body}</p>
            <CheckList items={solutions.plan.points} className="mt-5" />
          </Card>
          <Card tone="steel" className="p-7 sm:p-9">
            <h2 className="text-[24px] font-medium tracking-[-0.02em]">{solutions.code.title}</h2>
            <p className="mt-3 text-pretty text-[16px] leading-[1.55] text-muted">{solutions.code.body}</p>
            <TextLink href="/contato?topic=orcamento" className="mt-5">
              Tirar uma dúvida sobre isso
            </TextLink>
          </Card>
        </Container>
      </section>

      <section className="pb-8">
        <Container size="xl">
          <Card className="flex flex-col items-start gap-4 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
              <h2 className="text-[22px] font-medium tracking-[-0.02em]">Não sabe qual formato é o seu?</h2>
              <p className="mt-1 text-[16px] text-muted">Conte o que precisa no briefing e sugerimos o caminho.</p>
            </div>
            <ButtonLink href="/orcamento" size="lg" className="shrink-0">
              Pedir orçamento
            </ButtonLink>
          </Card>
        </Container>
      </section>

      <Mission />
    </>
  )
}
