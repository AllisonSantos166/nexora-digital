import { TextLink } from '../components/Button'
import { Container } from '../components/Container'
import { LogoMark } from '../components/Logo'
import { Reveal } from '../components/Reveal'
import { Streaks } from '../components/Streaks'
import { Eyebrow } from '../components/Typography'
import { why } from '../content'

/**
 * "Por que a Inovavexa?": one transparent panel with continuous text split into
 * topics, so the argument reads as an argument instead of a grid of short cards.
 */
export function Why() {
  return (
    <section aria-labelledby="why-title" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-x-0 top-1/2 -z-10 h-[150%] -translate-y-1/2" aria-hidden>
        <Streaks intensity={1.4} />
      </div>
      <Container size="xl">
        <Reveal>
          <div className="depth relative isolate overflow-hidden rounded-panel border border-white/12 bg-[#0a0512]/55 p-7 backdrop-blur-sm sm:p-10 lg:p-14">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_85%_0%,rgba(139,92,246,0.18),transparent_70%)]" aria-hidden />
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.25fr] lg:gap-14">
              <div className="flex flex-col items-start">
                <Eyebrow>Por que a Inovavexa</Eyebrow>
                <h2 id="why-title" className="display mt-4 text-balance text-[32px] sm:text-[38px] lg:text-[42px]">
                  {why.title.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h2>
                <p className="mt-5 text-pretty text-[16px] leading-[1.6] text-muted">{why.lead}</p>
                <TextLink href="/servicos" className="mt-6">
                  Ver como trabalhamos
                </TextLink>
                <LogoMark className="mt-10 size-16 rounded-[18px] ring-1 ring-white/20 lg:mt-auto" />
              </div>

              <ol className="flex flex-col divide-y divide-white/[0.09] border-t border-white/[0.09]">
                {why.topics.map((topic, i) => (
                  <li key={topic.title} className="grid gap-2 py-5 sm:grid-cols-[2.5rem_1fr] sm:gap-4">
                    <span className="text-[13px] font-medium tabular-nums text-violet-text/80">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="text-[17px] font-medium tracking-[-0.01em] text-white">{topic.title}</h3>
                      <p className="mt-1.5 text-pretty text-[15px] leading-[1.6] text-muted">{topic.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
