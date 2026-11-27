import { BrowserMockup } from '../components/BrowserMockup'
import { Card, CardText } from '../components/Card'
import { Container } from '../components/Container'
import { LogoMark } from '../components/Logo'
import { Pedigree } from '../components/Pedigree'
import { Reveal } from '../components/Reveal'
import { Streaks } from '../components/Streaks'
import { SectionHeading } from '../components/Typography'
import { why } from '../content'

/** "Por que Nexora Digital?": three proof cards over a band of violet streaks. */
export function Why() {
  const [team, prototype, volume] = why.cards
  return (
    <section aria-labelledby="why-title" className="relative isolate overflow-hidden py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading id="why-title" title={why.title} />
        </Reveal>
      </Container>
      <div className="relative mt-14 sm:mt-20">
        <div className="absolute inset-x-0 top-1/2 -z-10 h-[150%] -translate-y-1/2" aria-hidden>
          <Streaks intensity={1.6} />
        </div>
        <Container size="xl">
          <ul className="mx-auto grid max-w-[420px] gap-4 lg:max-w-[1180px] lg:grid-cols-3 lg:gap-8">
            <Reveal as="li">
              <Card tone="violet" as="article" className="flex h-[560px] flex-col sm:h-[600px]">
                <div className="absolute inset-0 -z-10" aria-hidden>
                  <div className="grain absolute inset-0" />
                  <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_80%_15%,rgba(255,255,255,0.18),transparent_70%)]" />
                </div>
                <CardText title={team.title} body={team.body} />
                <div className="relative mt-auto flex flex-col items-center gap-5 pb-6">
                  <LogoMark className="size-24 rounded-[24px] shadow-glow-violet" />
                  <p className="px-8 text-center text-[13px] leading-relaxed text-white/75">
                    120+ sites no ar para marcas de saúde, educação, varejo e serviços.
                  </p>
                </div>
                <div className="mt-auto p-1.5">
                  <Pedigree marks={why.pedigree} />
                </div>
              </Card>
            </Reveal>
            <Reveal as="li" delay={0.08}>
              <Card tone="indigo" as="article" className="flex h-[560px] flex-col sm:h-[600px]">
                <div className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-[#2c1250] to-transparent" aria-hidden />
                <CardText title={prototype.title} body={prototype.body} />
                <div className="relative mx-auto mt-auto w-[92%] translate-y-[6%]">
                  <div className="absolute inset-[12%] -z-10 rounded-full bg-violet/45 blur-[60px]" aria-hidden />
                  <BrowserMockup variant="landing" label="" className="rotate-[-2deg] shadow-card" />
                </div>
              </Card>
            </Reveal>
            <Reveal as="li" delay={0.16}>
              <Card tone="stripes" as="article" className="flex h-[560px] flex-col sm:h-[600px]">
                <div className="absolute inset-x-0 top-0 -z-10 h-[45%] bg-gradient-to-b from-[#3b1a63] via-[#2a1050]/70 to-transparent" aria-hidden />
                <CardText title={volume.title} body={volume.body} />
                <p className="mt-auto px-6 pb-8 text-center text-[88px] font-medium leading-none tracking-[-0.05em] sm:text-[104px]">
                  {volume.stat}
                  <span className="ml-1 text-[0.62em]">{volume.unit}</span>
                </p>
              </Card>
            </Reveal>
          </ul>
        </Container>
      </div>
    </section>
  )
}
