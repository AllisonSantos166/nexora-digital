import { BrowserMockup } from '../components/BrowserMockup'
import type { PreviewVariant } from '../components/BrowserMockup'
import { TextLink } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/Typography'
import { audiences, cta } from '../content'
import type { Segment } from '../content'

const preview: Record<Segment, PreviewVariant> = {
  institucional: 'institutional',
  landing: 'landing',
  catalogo: 'app',
}

/** "Para quem construímos": the three formats, each with a site preview. */
export function Audiences() {
  return (
    <section aria-labelledby="audiences-title" className="pb-10 pt-24 sm:pb-12 sm:pt-32">
      <Container>
        <Reveal>
          <SectionHeading id="audiences-title" title="Para quem construímos" size="md" />
        </Reveal>
        <ul className="mx-auto mt-14 grid max-w-[1120px] gap-12 sm:grid-cols-3 sm:gap-6">
          {audiences.map((a, i) => (
            <Reveal as="li" key={a.id} delay={i * 0.08} className="flex">
              {/* A rounded frame around what was bare: the preview and the
                  text read as one piece instead of floating on the page. */}
              <div className="flex w-full flex-col items-center rounded-card border border-white/[0.12] bg-white/[0.025] px-5 pb-6 pt-5 text-center sm:px-6">
                <BrowserMockup variant={preview[a.id]} label="" className="w-full max-w-[340px] opacity-95 shadow-card" />
                <h3 className="mt-6 text-[17px] font-medium">{a.title}</h3>
                <p className="mt-2 max-w-[320px] text-pretty text-[15px] leading-[1.5] text-muted">{a.body}</p>
                <TextLink href={a.href} className="mt-3 text-[14px]">
                  {cta.label}
                </TextLink>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
