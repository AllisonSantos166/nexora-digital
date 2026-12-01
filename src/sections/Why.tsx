import { BrowserMockup } from '../components/BrowserMockup'
import { Card, CardText } from '../components/Card'
import { Container } from '../components/Container'
import { LogoMark } from '../components/Logo'
import { Reveal } from '../components/Reveal'
import { Streaks } from '../components/Streaks'
import { FlipCard } from '../effects/FlipGallery'
import { ParticleDrift } from '../effects/ParticleDrift'
import { SectionHeading } from '../components/Typography'
import { why } from '../content'

/** "Por que a Inovavexa?": three proof cards over a band of violet streaks. */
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
        <div className="absolute inset-0 -z-20 overflow-hidden rounded-panel" aria-hidden>
          <ParticleDrift density={34} />
        </div>
        <div className="absolute inset-x-0 top-1/2 -z-10 h-[150%] -translate-y-1/2" aria-hidden>
          <Streaks intensity={1.4} />
        </div>
        <Container size="xl">
          <ul className="mx-auto grid max-w-[420px] gap-4 lg:max-w-[1180px] lg:grid-cols-3 lg:gap-8">
            <Reveal as="li">
              <Card tone="violet" as="article" className="flex h-[560px] flex-col sm:h-[600px]">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_80%_15%,rgba(255,255,255,0.18),transparent_70%)]" aria-hidden />
                <CardText title={team.title} body={team.body} />
                <div className="relative mt-auto pb-10">
                  <FlipCard
                    className="mx-auto w-full max-w-[260px]"
                    front={
                      <div className="flex flex-col items-center gap-5">
                        <LogoMark className="size-24 rounded-[24px] shadow-glow-violet" />
                        <p className="px-8 text-center text-[13px] leading-relaxed text-white/75">
                          Sites institucionais e landing pages, cada um feito do zero.
                        </p>
                      </div>
                    }
                    back={
                      <div className="flex h-full items-center justify-center rounded-card bg-violet-1/40 p-6 text-center text-[14px] leading-relaxed text-white">
                        Conteúdo, design e código em um único estúdio.
                      </div>
                    }
                  />
                </div>
              </Card>
            </Reveal>
            <Reveal as="li" delay={0.08}>
              <Card tone="indigo" as="article" className="flex h-[560px] flex-col sm:h-[600px]">
                <div className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-[#2c1250] to-transparent" aria-hidden />
                <CardText title={prototype.title} body={prototype.body} />
                <div className="relative mx-auto mt-auto w-[92%] translate-y-[6%]">
                  <div className="absolute inset-[16%] -z-10 rounded-full bg-violet/40 blur-2xl" aria-hidden />
                  <FlipCard
                    front={<BrowserMockup variant="landing" label="" className="rotate-[-2deg] shadow-card" />}
                    back={
                      <div className="flex h-full items-center justify-center rounded-card bg-indigo-2/60 p-6 text-center text-[13px] leading-relaxed text-white/90">
                        Do briefing ao código em sprints curtos, sem template.
                      </div>
                    }
                  />
                </div>
              </Card>
            </Reveal>
            <Reveal as="li" delay={0.16}>
              <Card tone="stripes" as="article" className="flex h-[560px] flex-col sm:h-[600px]">
                <div className="absolute inset-x-0 top-0 -z-10 h-[45%] bg-gradient-to-b from-[#3b1a63] via-[#2a1050]/70 to-transparent" aria-hidden />
                <CardText title={volume.title} body={volume.body} />
                <div className="relative mx-auto mt-auto w-[92%] translate-y-[6%]">
                  <FlipCard
                    front={<BrowserMockup variant="institutional" label="" className="rotate-[2deg] shadow-card" />}
                    back={
                      <div className="flex h-full items-center justify-center rounded-card bg-[#3b1a63]/70 p-6 text-center text-[13px] leading-relaxed text-white/90">
                        Estrutura pensada para conversão e SEO desde o dia um.
                      </div>
                    }
                  />
                </div>
              </Card>
            </Reveal>
          </ul>
        </Container>
      </div>
    </section>
  )
}
