import { ChevronRight } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { Eyebrow } from '../components/Typography'
import { catalog, catalogCallout } from '../content'
import { Link } from '../lib/router'

/*
  The door into the catalog on the home page: the six site plans with their
  prices, each one opening its own page. The header keeps the catalog link for
  desktop and the menu for phones; this window is the same door in the page
  body, where a visitor arrives without opening the menu.
*/

const brl = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export function CatalogCallout() {
  const sites = catalog.items.filter((item) => item.kind === 'site')
  return (
    <section aria-labelledby="catalog-callout-title" className="pb-12 pt-4 sm:pb-14">
      <Container>
        <Reveal>
          <Card className="grid gap-9 p-7 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14">
            <div className="flex flex-col items-start gap-4">
              <Eyebrow>{catalogCallout.eyebrow}</Eyebrow>
              <h2 id="catalog-callout-title" className="display text-[34px] sm:text-[46px]">
                {catalogCallout.title}
              </h2>
              <p className="max-w-[440px] text-pretty text-[16px] leading-[1.55] text-muted">{catalogCallout.body}</p>
              <ButtonLink href={catalogCallout.href} size="lg" className="mt-1">
                {catalogCallout.button}
              </ButtonLink>
              <p className="max-w-[420px] text-[13px] leading-relaxed text-faint">{catalogCallout.note}</p>
            </div>
            <ul className="flex flex-col">
              {sites.map((site) => (
                <li key={site.code}>
                  <Link
                    href={`/catalogo/${site.code}`}
                    className="group flex items-center gap-4 border-t border-white/10 py-3.5 transition-colors first:border-t-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-text"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[16px] font-medium text-white">{site.name}</span>
                      <span className="block truncate text-[13px] text-muted">{site.tagline}</span>
                    </span>
                    <span className="shrink-0 text-[15px] tabular-nums text-white">{brl(site.price)}</span>
                    <ChevronRight
                      className="size-4 shrink-0 text-violet-text transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </Container>
    </section>
  )
}
