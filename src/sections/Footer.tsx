import { Suspense, lazy } from 'react'

import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { contactInfo, footer } from '../content'
import { Link } from '../lib/router'

// The wordmark is a whole WebGL renderer. It is its own chunk, so a visitor
// who never scrolls to the footer never downloads the shader.
const VectorWordmark = lazy(() => import('../effects/VectorWordmark'))

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#050208] pb-10 pt-16">
      <Container size="xl">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.6fr_0.6fr_0.6fr]">
          <div className="flex flex-col gap-4">
            <Link href="/" className="-m-2 self-start rounded-[12px] p-2">
              <Logo />
            </Link>
            <p className="max-w-[280px] text-[15px] text-muted">{footer.blurb}</p>
            <ul className="flex flex-col gap-2 text-[15px]">
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="inline-flex min-h-10 items-center break-all text-muted transition-colors hover:text-white"
                  title="Comercial: propostas e fechamento"
                >
                  Comercial: {contactInfo.email}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactInfo.supportEmail}`}
                  className="inline-flex min-h-10 items-center break-all text-muted transition-colors hover:text-white"
                  title="Suporte: dúvidas e ajustes"
                >
                  Suporte: {contactInfo.supportEmail}
                </a>
              </li>
              <li>
                <a
                  href={contactInfo.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center text-muted transition-colors hover:text-white"
                >
                  {contactInfo.phone}
                </a>
              </li>
            </ul>
          </div>
          {footer.columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-[14px] font-medium text-white">{c.title}</h2>
              <ul className="mt-3 flex flex-col">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-10 min-w-10 items-center text-[15px] text-muted transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        {/*
          The wordmark is a quiet signature, not a banner: a small, blended
          canvas in the footer's own violet, with its edges masked into the
          page. No black plate, no readout labels.
        */}
        <div className="mt-14 flex flex-col gap-6 border-t border-white/[0.08] pt-10 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <div className="w-full max-w-[380px] sm:max-w-[420px]">
            <Suspense fallback={null}>
            <VectorWordmark
              text="INOVAVEXA"
              background="transparent"
              textColor="#c9a9ff"
              shade="#4c1d95"
              accent="rgba(139,92,246,0.22)"
              reach={220}
              handles={{ labels: false, size: 64, spread: 46 }}
              style={{
                width: '100%',
                height: 124,
                opacity: 0.62,
                maskImage:
                  'linear-gradient(90deg, transparent 0%, #000 15%, #000 85%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(90deg, transparent 0%, #000 15%, #000 85%, transparent 100%)',
              }}
            />
            </Suspense>
          </div>
          <p className="max-w-[420px] text-[13px] leading-relaxed text-faint sm:text-right">
            {footer.legal}
          </p>
        </div>
      </Container>
    </footer>
  )
}
