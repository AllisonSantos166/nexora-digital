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

/** Small label under a preview, naming what the drawn page is. */
const caption: Record<Segment, string> = {
  institucional: 'Site institucional',
  landing: 'Landing page',
  catalogo: 'Catálogo digital',
}

/** "Para quem criamos soluções digitais?": the three formats, each with a preview and structure. */
export function Audiences() {
  return (
    <section aria-labelledby="audiences-title" className="pb-10 pt-24 sm:pb-12 sm:pt-32">
      <Container size="xl">
        <Reveal>
          <SectionHeading
            id="audiences-title"
            eyebrow="Formatos"
            title="Para quem criamos soluções digitais?"
            body="Quem podemos ajudar? Conheça os negócios que podemos transformar. Três formatos de site, cada um com uma estrutura própria — as imagens mostram o tipo de página que o seu projeto recebe."
            size="md"
          />
        </Reveal>
        <ul className="mx-auto mt-14 grid max-w-[1180px] gap-10 sm:grid-cols-3 sm:gap-6">
          {audiences.map((a, i) => (
            <Reveal as="li" key={a.id} delay={i * 0.08} className="flex">
              {/* A rounded frame around what was bare: the preview and the
                  text read as one piece instead of floating on the page. */}
              <div className="flex w-full flex-col items-center rounded-card border border-white/[0.12] bg-white/[0.025] px-5 pb-6 pt-5 text-center sm:px-6">
                <BrowserMockup variant={preview[a.id]} label="" className="w-full max-w-[340px] opacity-95 shadow-card" />
                <span className="mt-2 block text-[12px] font-medium tracking-[0.02em] text-faint">
                  Exemplo · {caption[a.id]}
                </span>
                <h3 className="mt-4 text-[17px] font-medium">{a.title}</h3>
                <p className="mt-2 max-w-[340px] text-pretty text-[15px] leading-[1.5] text-muted">{a.body}</p>
                <p className="mt-3 max-w-[340px] text-pretty text-[14px] leading-[1.55] text-faint">{a.example}</p>
                <TextLink href={a.href} className="mt-4 text-[14px]">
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
