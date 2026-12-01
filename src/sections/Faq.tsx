import { Plus } from 'lucide-react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/Typography'
import { faq } from '../content'

/*
  The FAQ is native <details>, so it opens without a line of JavaScript, works
  with find-in-page and screen readers, and costs nothing in the bundle. The
  structured data is the same eight answers, so Google can show them too.
*/
const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading id="faq-title" title={faq.title} body={faq.body} size="md" />
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="mx-auto mt-12 max-w-[820px] border-t border-white/[0.09]">
            {faq.items.map((item) => (
              <li key={item.q} className="border-b border-white/[0.09]">
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[17px] font-medium text-white marker:content-none [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <Plus
                      className="mt-0.5 size-5 shrink-0 text-violet-text transition-transform duration-300 group-open:rotate-45"
                      aria-hidden
                    />
                  </summary>
                  <p className="max-w-[640px] pb-6 text-pretty text-[15px] leading-[1.6] text-muted">{item.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  )
}
