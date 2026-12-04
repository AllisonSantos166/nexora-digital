import { ArrowRight, Check, Code2, Image as ImageIcon, MessageSquare, Palette, Rocket, Smartphone, Type } from 'lucide-react'
import { useState } from 'react'

import { BrowserMockup } from '../components/BrowserMockup'
import { Container } from '../components/Container'
import { NeonFrame } from '../components/NeonFrame'
import { TiltFrame } from '../components/TiltFrame'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/Typography'
import { milestones } from '../content'
import { cx } from '../lib/cx'

/*
  The project timeline. The arrow above marks the direction, and each stage has
  a small drawing of what happens at that point: the blank briefing sheet, the
  phone receiving the client's material, the prototype, the code under test and
  the site live. Everything is markup and CSS; nothing here is an image.
*/

function BriefingVisual() {
  return (
    <div className="mx-auto w-[min(240px,72%)] rounded-[18px] bg-white p-5 shadow-[0_24px_60px_-24px_rgba(139,92,246,0.7)]">
      <span className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-black/45">
        <MessageSquare className="size-3.5" aria-hidden /> BRIEFING
      </span>
      <div className="mt-4 flex flex-col gap-2" aria-hidden>
        <span className="block h-2 w-[82%] rounded-full bg-black/80" />
        <span className="block h-2 w-[60%] rounded-full bg-black/20" />
        <span className="block h-2 w-[72%] rounded-full bg-black/20" />
        <span className="mt-2 block h-2 w-[46%] rounded-full bg-violet-600/60" />
      </div>
    </div>
  )
}

function ContentVisual() {
  const items = [
    { icon: ImageIcon, label: 'Fotos' },
    { icon: Type, label: 'Textos' },
    { icon: Palette, label: 'Cores' },
  ]
  return (
    <div className="flex items-center justify-center gap-4 sm:gap-7">
      <ul className="flex flex-col gap-2.5">
        {items.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-[13px] font-medium text-white ring-1 ring-inset ring-white/15"
          >
            <Icon className="size-4 text-violet-text" aria-hidden />
            {label}
          </li>
        ))}
      </ul>
      <ArrowRight className="size-5 shrink-0 text-violet-text" aria-hidden />
      <div className="relative h-[218px] w-[116px] shrink-0 rounded-[26px] border border-white/25 bg-black/60 p-2">
        <span className="mx-auto block h-1 w-8 rounded-full bg-white/30" aria-hidden />
        <div className="mt-4 flex flex-col gap-2 rounded-[18px] bg-white/[0.06] p-3" aria-hidden>
          <span className="grid size-9 place-items-center rounded-full bg-violet-2/30 text-violet-text">
            <Check className="size-4" />
          </span>
          <span className="mt-1 block h-1.5 w-full rounded-full bg-white/40" />
          <span className="block h-1.5 w-3/4 rounded-full bg-white/20" />
          <span className="block h-1.5 w-5/6 rounded-full bg-white/20" />
          <span className="mt-2 block h-7 w-full rounded-[8px] bg-violet-2/70" />
        </div>
      </div>
    </div>
  )
}

function CodeVisual() {
  return (
    <div className="relative mx-auto w-[min(300px,84%)]">
      <div className="overflow-hidden rounded-[16px] bg-[#0b0614] ring-1 ring-inset ring-white/15">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden>
          <span className="size-1.5 rounded-full bg-white/30" />
          <span className="size-1.5 rounded-full bg-white/20" />
          <span className="size-1.5 rounded-full bg-white/20" />
          <span className="ml-2 text-[10px] text-white/40">index.tsx</span>
        </div>
        <div className="flex flex-col gap-2 p-4" aria-hidden>
          <span className="block h-1.5 w-[62%] rounded-full bg-violet-2/80" />
          <span className="block h-1.5 w-[84%] rounded-full bg-white/20" />
          <span className="block h-1.5 w-[48%] rounded-full bg-white/20" />
          <span className="block h-1.5 w-[70%] rounded-full bg-violet-2/50" />
          <span className="block h-1.5 w-[38%] rounded-full bg-white/20" />
          <span className="mt-1 block h-1.5 w-[56%] rounded-full bg-white/20" />
        </div>
      </div>
      <span className="absolute -bottom-4 -right-2 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-black shadow-card">
        <Smartphone className="size-3.5" aria-hidden /> Testado no celular
        <Check className="size-3.5 text-violet-700" aria-hidden />
      </span>
    </div>
  )
}

function LaunchVisual() {
  return (
    <div className="relative mx-auto w-[min(320px,88%)]">
      <BrowserMockup variant="landing" label="" className="shadow-card" />
      <span className="absolute -right-2 -top-3 flex items-center gap-1.5 rounded-full bg-violet-2 px-3 py-1.5 text-[12px] font-semibold text-black shadow-glow-violet">
        <Rocket className="size-3.5" aria-hidden /> No ar
      </span>
    </div>
  )
}

function PrototypeVisual() {
  return (
    <div className="relative mx-auto w-[min(320px,88%)]">
      <BrowserMockup variant="institutional" label="" className="shadow-card" />
      <span className="absolute -bottom-3 -left-2 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-black shadow-card">
        <Code2 className="size-3.5 text-violet-700" aria-hidden /> Tela aprovada
      </span>
    </div>
  )
}

const visuals = [BriefingVisual, ContentVisual, PrototypeVisual, CodeVisual, LaunchVisual]

export function Milestones({ title = 'Como um projeto acontece' }: { title?: string }) {
  const [active, setActive] = useState(0)
  const Visual = visuals[active] ?? BriefingVisual

  return (
    <section aria-labelledby="milestones-title" className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            id="milestones-title"
            title={title}
            body="A primeira versão fica pronta em poucos dias. Cerca de uma semana é dedicada aos testes do site — celular, computador, links, formulários e velocidade — antes de ele ir ao ar. Toque em uma etapa para ver o que acontece."
            size="md"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-12 hidden items-center gap-3 md:flex" aria-hidden>
            <span className="shrink-0 text-[13px] text-faint">Início</span>
            <span className="h-px flex-1 bg-gradient-to-r from-white/5 via-white/25 to-violet-2/70" />
            <ArrowRight className="-ml-5 size-4 text-violet-2" />
            <span className="shrink-0 text-[13px] text-faint">No ar</span>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:items-stretch">
          <Reveal className="h-full">
            {/*
              One frame for all five stages: switching a step swaps the drawing
              inside the window, never the window's own size or position. The
              neon rim and the tilt sit on wrappers of their own, so the
              fade-in of the new drawing keeps its own animation.
            */}
            <NeonFrame className="h-full" radius="rounded-card">
              <TiltFrame className="h-full" max={2} scale={1.03}>
                <div className="depth relative flex h-[318px] items-center justify-center overflow-hidden rounded-card bg-surface p-6 ring-1 ring-inset ring-white/10 sm:h-[382px] sm:p-9 lg:h-[440px]">
                  <div className="absolute inset-[18%] -z-10 rounded-full bg-violet/[0.12] blur-3xl" aria-hidden />
                  <div key={active} className="rise-in flex w-full items-center justify-center">
                    <Visual />
                  </div>
                </div>
              </TiltFrame>
            </NeonFrame>
          </Reveal>

          <ol className="flex flex-col gap-2">
            {milestones.map((m, i) => (
              <Reveal as="li" key={m.title} delay={i * 0.04}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={cx(
                    'flex w-full items-start gap-4 rounded-[18px] px-4 py-3.5 text-left transition-colors',
                    i === active
                      ? 'bg-white text-black'
                      : 'bg-surface text-soft ring-1 ring-inset ring-white/10 hover:bg-surface-2 hover:text-white',
                  )}
                >
                  <span
                    className={cx(
                      'mt-0.5 grid size-7 shrink-0 place-items-center rounded-full text-[13px] font-semibold tabular-nums',
                      i === active ? 'bg-black text-white' : 'bg-white/10 text-muted',
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[16px] font-medium">{m.title}</span>
                    {i === active ? (
                      <span className="mt-1 block text-pretty text-[14px] leading-[1.5] text-black/65">{m.body}</span>
                    ) : null}
                  </span>
                </button>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
