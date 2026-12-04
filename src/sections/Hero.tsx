import type { CSSProperties } from 'react'

import { BrowserMockup } from '../components/BrowserMockup'
import { ButtonLink } from '../components/Button'
import { Badge } from '../components/Controls'
import { Container } from '../components/Container'
import { NeonFrame } from '../components/NeonFrame'
import { VenomButton } from '../components/VenomButton'
import { hero, photos } from '../content'

// The entrance is a one-shot CSS animation (see styles.css), so nothing is
// parsed or executed to play it. The headline moves but never fades: fading it
// in would push out the moment the browser can report the largest paint.
const at = (seconds: number) => ({ '--enter-delay': `${seconds}s` }) as CSSProperties

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* The supplied art, dimmed under a black sky in one gradient pass */}
      <div className="absolute inset-0 -z-20" aria-hidden>
        <img
          src={photos.background}
          srcSet={`${photos.backgroundSmall} 900w, ${photos.background} 1600w`}
          sizes="100vw"
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(5,2,8,0.6)_0%,rgba(5,2,8,0.78)_45%,#050208_100%)]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-violet-2/60 to-transparent" aria-hidden />
      <Container size="xl" className="grid min-h-[min(100svh,920px)] items-center gap-10 pb-16 pt-28 lg:grid-cols-[1.05fr_1fr] lg:pb-10 lg:pt-24">
        <div className="flex flex-col items-start gap-7">
          <div className="enter" style={at(0)}>
            <Badge tone="violet">{hero.eyebrow}</Badge>
          </div>
          <h1 id="hero-title" className="enter-up display text-balance text-[46px] sm:text-[64px] lg:text-[76px]" style={at(0.08)}>
            {hero.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h1>
          <p className="enter max-w-[520px] text-pretty text-[18px] leading-[1.55] text-muted" style={at(0.16)}>
            {hero.body}
          </p>
          <div className="enter flex flex-wrap items-center gap-3" style={at(0.24)}>
            <VenomButton href={hero.primary.href} tone="violet">
              {hero.primary.label}
            </VenomButton>
            <ButtonLink href={hero.secondary.href} size="lg" variant="secondary">
              {hero.secondary.label}
            </ButtonLink>
          </div>
        </div>
        <div className="enter-scale relative mx-auto w-full max-w-[560px]" style={at(0.1)}>
          <div className="absolute inset-[18%] -z-10 rounded-full bg-[radial-gradient(circle,rgb(139_92_246/0.34),transparent_70%)]" aria-hidden />
          {/* Main window: the lit rim alone, never together with the lean. */}
          <NeonFrame radius="rounded-[18px]" rimRadius="18px">
            <BrowserMockup tilt={false} className="shadow-card" />
          </NeonFrame>
        </div>
      </Container>
    </section>
  )
}
