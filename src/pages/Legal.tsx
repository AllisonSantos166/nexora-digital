import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { PageHeader } from '../components/PageHeader'
import { legal } from '../content'

function LegalPage({ doc }: { doc: (typeof legal)['privacy'] }) {
  return (
    <>
      <PageHeader tone="plain" eyebrow={doc.eyebrow} title={doc.title} body={doc.updated} />
      <section aria-label={doc.title} className="pb-24">
        <Container size="md" className="flex flex-col gap-4">
          {doc.sections.map((s) => (
            <Card key={s.title} as="article" className="p-6 sm:p-8">
              <h2 className="text-[22px] font-medium tracking-[-0.02em]">{s.title}</h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="mt-3 text-pretty text-[16px] leading-[1.6] text-muted">
                  {p}
                </p>
              ))}
            </Card>
          ))}
        </Container>
      </section>
    </>
  )
}

export function Privacy() {
  return <LegalPage doc={legal.privacy} />
}

export function Terms() {
  return <LegalPage doc={legal.terms} />
}

export function Cookies() {
  return <LegalPage doc={legal.cookies} />
}
