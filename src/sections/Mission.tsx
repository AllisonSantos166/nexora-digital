import { Container } from '../components/Container'
import { LinkRow } from '../components/Controls'
import { NeonFrame } from '../components/NeonFrame'
import { LogoMark } from '../components/Logo'
import { Reveal } from '../components/Reveal'
import { mission } from '../content'

/** "Vamos construir o seu próximo site?": the violet panel with three ways in. */
export function Mission() {
  return (
    <section aria-labelledby="mission-title" className="pb-24 pt-8 sm:pb-32">
      <Container>
        <Reveal>
          {/* The panel that asks "Vamos construir o seu próximo site?": one of
              the main surfaces, so it gets the lit rim. */}
          <NeonFrame radius="rounded-panel" rimRadius="32px">
            <div className="depth relative isolate grid overflow-hidden rounded-panel bg-[radial-gradient(90%_120%_at_0%_100%,#c4a2ff_0%,#8b5cf6_28%,#4c1d95_58%,#1b0a33_100%)] p-7 sm:p-10 lg:min-h-[420px] lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:p-14">
              <div
                className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(70%_70%_at_20%_80%,#000,transparent)]"
                aria-hidden
              />
              <div className="flex flex-col">
                <h2 id="mission-title" className="display text-[44px] sm:text-[56px]">
                  {mission.title.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </h2>
                <LogoMark className="mt-10 size-20 rounded-[20px] self-start ring-1 ring-white/25 lg:mt-auto" />
              </div>
              <ul className="mt-12 flex flex-col self-center lg:mt-0">
                {mission.rows.map((r) => (
                  <li key={r.title}>
                    <LinkRow href={r.href} title={r.title} body={r.body} />
                  </li>
                ))}
              </ul>
            </div>
          </NeonFrame>
        </Reveal>
      </Container>
    </section>
  )
}
