import { BrowserMockup } from '../components/BrowserMockup'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { LogoMark } from '../components/Logo'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/Typography'
import { company } from '../content'
import { Milestones } from '../sections/Milestones'
import { Mission } from '../sections/Mission'

export function Company() {
  return (
    <>
      <PageHeader
        tone="violet"
        eyebrow={company.eyebrow}
        title={company.title}
        body={company.body}
        aside={
          <Card tone="violet" className="mx-auto aspect-[4/4.4] w-full max-w-[440px]">
            <div className="absolute inset-0 grid place-items-center" aria-hidden>
              <div className="absolute inset-[20%] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.16),transparent_70%)]" />
              <LogoMark className="size-44 rounded-[40px] shadow-glow-violet" />
            </div>
          </Card>
        }
      />

      <section aria-labelledby="values-title" className="py-16 sm:py-20">
        <Container size="xl">
          <Reveal>
            <SectionHeading id="values-title" title="Como trabalhamos" size="md" />
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {company.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06}>
                <Card tone={i === 0 ? 'violet' : i === 1 ? 'indigo' : 'stripes'} className="flex h-[280px] flex-col justify-end p-7">
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 to-transparent" aria-hidden />
                  <h3 className="text-[22px] font-medium tracking-[-0.02em]">{v.title}</h3>
                  <p className="mt-2 text-pretty text-[16px] leading-[1.5] text-white/85">{v.body}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <Milestones title="Como um projeto acontece" />

      <section className="pb-24 pt-4">
        <Container size="xl">
          <BrowserMockup variant="institutional" className="mx-auto max-w-[860px] shadow-card" />
        </Container>
      </section>

      <Mission />
    </>
  )
}
