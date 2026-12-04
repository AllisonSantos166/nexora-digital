import { lazy, Suspense, useEffect, useRef } from 'react'
import type { ComponentType, ReactNode } from 'react'

import { Insights } from './components/Insights'
import InfiniteTendrils from './effects/InfiniteTendrils'
import { seo } from './content'
import { pageMeta } from './lib/pageMeta'
import { match, scrollToHash, useLocation } from './lib/router'
import { applyMeta } from './lib/seo'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Footer } from './sections/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { Nav } from './sections/Nav'

// Inner pages load on demand so the landing page ships alone.
const page = <K extends string>(load: () => Promise<Record<K, ComponentType<{ slug?: string }>>>, name: K) =>
  lazy(() => load().then((m) => ({ default: m[name] })))
const Services = page(() => import('./pages/Services'), 'Services')
const Catalog = page(() => import('./pages/Catalog'), 'Catalog')
const CatalogDetail = page(() => import('./pages/CatalogDetail'), 'CatalogDetail')
const Solutions = page(() => import('./pages/Solutions'), 'Solutions')
const Company = page(() => import('./pages/Company'), 'Company')
const Quote = page(() => import('./pages/Quote'), 'Quote')
const Contact = page(() => import('./pages/Contact'), 'Contact')
const Privacy = page(() => import('./pages/Legal'), 'Privacy')
const Terms = page(() => import('./pages/Legal'), 'Terms')
const Cookies = page(() => import('./pages/Legal'), 'Cookies')
const StyleGuide = page(() => import('./pages/StyleGuide'), 'StyleGuide')

/*
  The route table. Add a page by adding a line here, its title in
  `lib/pageMeta.ts` (the same source writes the build-time HTML) and a link in
  `nav` (src/content.ts).
*/
type Params = Record<string, string>
type Route = { path: string; render: (p: Params) => ReactNode }

const routes: Route[] = [
  { path: '/', render: () => <Home /> },
  { path: '/servicos', render: () => <Services /> },
  { path: '/catalogo', render: () => <Catalog /> },
  { path: '/catalogo/:slug', render: (p) => <CatalogDetail slug={p.slug} /> },
  { path: '/solucoes', render: () => <Solutions /> },
  { path: '/empresa', render: () => <Company /> },
  { path: '/orcamento', render: () => <Quote /> },
  { path: '/contato', render: () => <Contact /> },
  { path: '/privacidade', render: () => <Privacy /> },
  { path: '/termos', render: () => <Terms /> },
  { path: '/cookies', render: () => <Cookies /> },
  { path: '/styleguide', render: () => <StyleGuide /> },
]

function resolve(path: string) {
  for (const r of routes) {
    const params = match(r.path, path)
    if (params) return { route: r, params }
  }
  return null
}

export function App() {
  const { path, hash } = useLocation()
  const hit = resolve(path)
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)
  // The title and the description live in `lib/pageMeta.ts`, which is also what
  // writes the real HTML file of each route at build time.
  const meta = pageMeta(path)
  const title = meta?.title ?? 'Página não encontrada'
  const description = meta?.description ?? seo['/']
  // The 404, an unknown plan code and the style guide stay out of search results.
  const noindex = !hit || !meta || !!meta.noindex

  useEffect(() => {
    applyMeta({ title, description, path, noindex })
  }, [title, description, path, noindex])

  // On navigation: jump to the hash target (after the page renders) or the
  // top, and move focus to <main> so screen readers announce the new page.
  useEffect(() => {
    // Read and clear `first` inside the frame: StrictMode runs this effect
    // twice on mount and cancels the first frame, so the page load still
    // counts as first and focus is not pulled into <main>.
    let raf = 0
    let tries = 0
    const run = () => {
      const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
      if (hash && !target && tries++ < 120) {
        raf = requestAnimationFrame(run)
        return
      }
      const isFirst = first.current
      first.current = false
      scrollToHash(hash, !isFirst)
      if (!isFirst && !hash) main.current?.focus({ preventScroll: true })
    }
    raf = requestAnimationFrame(run)
    return () => cancelAnimationFrame(raf)
  }, [path, hash])

  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-control bg-white px-5 py-2.5 text-[14px] font-medium text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70]"
      >
        Ir para o conteúdo
      </a>
      {/*
        The background is decoration: it sits at z-index 0, and `main` and the
        footer are lifted above it, so the filaments can never paint over a
        card, a window or a line of text.
      */}
      <InfiniteTendrils
        style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
        colors={['#f472b6', '#a855f7']}
        density={460}
        speed={24}
        trail={60}
      />
      <Nav />
      <main id="main" ref={main} tabIndex={-1} className="relative z-10 outline-none">
        <Suspense fallback={<div className="min-h-screen" />}>{hit ? hit.route.render(hit.params) : <NotFound />}</Suspense>
      </main>
      <Footer />
      <WhatsAppFloat />
      {/* Vercel's own counters: one shared script, no cookies, no banner. */}
      <Insights />
    </>
  )
}
