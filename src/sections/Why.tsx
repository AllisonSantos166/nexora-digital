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
          <div className="depth relative isolate overflow-hidden rounded-panel border border-white/12 bg-[#0a0512]/55 p-7 sm:p-10 lg:p-14">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_85%_0%,rgba(139,92,246,0.18),transparent_70%)]" aria-hidden />
            {/*
              The heading fills the top of the panel and the topics run in two
              columns. A single column beside the title left a tall empty strip
              on wide screens, because the list is far longer than the heading.
            */}
            <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-14">
              <div className="flex flex-col items-start">
                <Eyebrow>Por que a Inovavexa</Eyebrow>
                <h2 id="why-title" className="display mt-4 text-balance text-[32px] sm:text-[38px] lg:text-[42px]">
                  {why.title.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h2>
              </div>
              <div className="flex flex-col items-start">
                <p className="text-pretty text-[16px] leading-[1.6] text-muted">{why.lead}</p>
                <div className="mt-6 flex w-full items-center justify-between gap-6">
                  <TextLink href="/servicos">Ver como trabalhamos</TextLink>
                  <LogoMark className="size-14 rounded-[16px] ring-1 ring-white/20" />
                </div>
              </div>
            </div>

            <ol className="mt-10 grid md:grid-cols-2 md:gap-x-12">
              {why.topics.map((topic, i) => (
                <li key={topic.title} className="grid gap-2 border-t border-white/[0.09] py-5 sm:grid-cols-[2.5rem_1fr] sm:gap-4">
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
        </Reveal>
      </Container>
    </section>
  )
}
