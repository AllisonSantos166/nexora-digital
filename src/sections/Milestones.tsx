import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/Typography'
import { milestones } from '../content'
import { cx } from '../lib/cx'

/** The project timeline, with the current step lit. */
export function Milestones({ title = 'Como um projeto acontece' }: { title?: string }) {
  const active = milestones.findIndex((m) => m.current)
  return (
    <section aria-labelledby="milestones-title" className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            id="milestones-title"
            title={title}
            body="A base do site fica pronta em cerca de uma semana; o site completo, em duas. O prazo final varia conforme o tamanho do projeto."
            size="md"
          />
        </Reveal>
        <ol className="relative mt-14 grid gap-8 md:grid-cols-5 md:gap-5">
          <span className="absolute left-[7px] top-2 h-[calc(100%-16px)] w-px bg-white/12 md:left-0 md:top-[7px] md:h-px md:w-full" aria-hidden />
          {milestones.map((m, i) => (
            <Reveal as="li" key={m.title} delay={i * 0.06} className="relative flex flex-col gap-2 pl-8 md:pl-0 md:pt-8">
              <span
                className={cx(
                  'round absolute left-0 top-0.5 size-[15px] rounded-full ring-4 ring-[#050208] md:top-0',
                  m.current ? 'bg-violet-2 shadow-[0_0_24px_4px_rgb(168_85_247/0.6)]' : i < active ? 'bg-white' : 'bg-white/25',
                )}
                aria-hidden
              />
              <span className={cx('text-[14px] font-medium tabular-nums', m.current ? 'text-violet-3' : 'text-muted')}>
                Etapa {i + 1}
                {m.current ? <span className="ml-2 text-soft">Agora</span> : null}
              </span>
              <h3 className="text-[17px] font-medium">{m.title}</h3>
              <p className="text-pretty text-[15px] leading-[1.5] text-muted">{m.body}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
