import { BrowserMockup } from '../components/BrowserMockup'
import { TextLink } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/Typography'
import { audiences, cta } from '../content'

/** "Para quem construímos": the two audiences, each with a site preview. */
export function Audiences() {
  return (
    <section aria-labelledby="audiences-title" className="pb-10 pt-24 sm:pb-12 sm:pt-32">
      <Container>
        <Reveal>
          <SectionHeading id="audiences-title" title="Para quem construímos" size="md" />
        </Reveal>
        <ul className="mx-auto mt-14 grid max-w-[900px] gap-14 sm:grid-cols-2 sm:gap-10">
          {audiences.map((a, i) => (
            <Reveal as="li" key={a.id} delay={i * 0.1} className="flex flex-col items-center text-center">
              <BrowserMockup
                variant={i === 0 ? 'institutional' : 'landing'}
                label=""
                className="w-full max-w-[340px] opacity-95 shadow-card"
              />
              <h3 className="mt-6 text-[17px] font-medium">{a.title}</h3>
              <p className="mt-2 max-w-[320px] text-pretty text-[15px] leading-[1.5] text-muted">{a.body}</p>
              <TextLink href={a.href} className="mt-3 text-[14px]">
                {cta.label}
              </TextLink>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
