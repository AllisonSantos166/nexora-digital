import { motion } from 'motion/react'

import { BrowserMockup } from '../components/BrowserMockup'
import { ButtonLink } from '../components/Button'
import { Badge } from '../components/Controls'
import { Container } from '../components/Container'
import { hero, photos } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* The supplied art, dimmed under a black sky */}
      <div className="absolute inset-0 -z-20" aria-hidden>
        <img src={photos.background} alt="" width={1600} height={900} fetchPriority="high" className="h-full w-full object-cover opacity-70" />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(5,2,8,0.55)_0%,rgba(5,2,8,0.7)_45%,#050208_100%)]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-violet-2/60 to-transparent" aria-hidden />
      <Container size="xl" className="grid min-h-[min(100svh,920px)] items-center gap-10 pb-16 pt-28 lg:grid-cols-[1.05fr_1fr] lg:pb-10 lg:pt-24">
        <div className="flex flex-col items-start gap-7">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            <Badge tone="violet" pulse>
              {hero.eyebrow}
            </Badge>
          </motion.div>
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease }}
            className="display text-balance text-[46px] sm:text-[64px] lg:text-[76px]"
          >
            {hero.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease }}
            className="max-w-[520px] text-pretty text-[18px] leading-[1.55] text-muted"
          >
            {hero.body}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease }}
            className="flex flex-wrap items-center gap-3"
          >
            <ButtonLink href={hero.primary.href} size="lg">
              {hero.primary.label}
            </ButtonLink>
            <ButtonLink href={hero.secondary.href} size="lg" variant="secondary">
              {hero.secondary.label}
            </ButtonLink>
          </motion.div>
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-4 grid w-full max-w-[560px] grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            {hero.stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <dt className="order-2 text-[13px] leading-snug text-muted">{s.label}</dt>
                <dd className="order-1 text-[28px] font-medium tracking-[-0.03em] sm:text-[34px]">
                  {s.value}
                  <span className="ml-1 text-[16px] text-soft sm:text-[18px]">{s.unit}</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.1, ease }}
          className="relative mx-auto w-full max-w-[560px]"
        >
          <div className="absolute inset-[10%] -z-10 rounded-full bg-violet/35 blur-[90px]" aria-hidden />
          <BrowserMockup className="animate-float shadow-card" />
        </motion.div>
      </Container>
    </section>
  )
}
