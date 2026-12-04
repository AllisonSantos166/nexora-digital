import { brand, catalog, catalogPlans, seo } from '../content'

/*
  The title and the description of every address on the site, in one place.
  The app reads it on navigation and `vite.config.ts` reads it at build time to
  write a real HTML file per route — link previews (WhatsApp, Instagram) do not
  run JavaScript, so the tags have to be in the file, not set later.
*/

export type PageMeta = {
  title: string
  description: string
  /** Keeps the page out of search results (the style guide). */
  noindex?: boolean
}

const titles: Record<string, string> = {
  '/': brand.name,
  '/servicos': 'Serviços',
  '/catalogo': 'Catálogo',
  '/solucoes': 'Soluções',
  '/empresa': 'Empresa',
  '/orcamento': 'Orçamento',
  '/contato': 'Contato',
  '/privacidade': 'Política de privacidade',
  '/termos': 'Termos de uso',
  '/cookies': 'Política de cookies',
  '/styleguide': 'Style guide',
}

/** Every static address, in the order they are written at build time. */
export const staticPaths = Object.keys(titles)

/** Cut at a word boundary so a description never ends mid-word. */
function clip(text: string, max = 158) {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  const lastSpace = cut.lastIndexOf(' ')
  return `${cut.slice(0, lastSpace > 60 ? lastSpace : cut.length).trimEnd()}…`
}

/** `null` when the address does not exist (an unknown plan code). */
export function pageMeta(path: string): PageMeta | null {
  const clean = path.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/'

  const detail = clean.match(/^\/catalogo\/([^/]+)$/)
  if (detail) {
    const code = detail[1].toUpperCase()
    const item = catalog.items.find((i) => i.code === code)
    if (!item) return null
    const summary = catalogPlans[item.code]?.summary ?? item.body
    return {
      title: item.name,
      description: clip(`${item.name} (${item.code}): ${summary} Valor de referência e o que está incluído.`),
    }
  }

  const title = titles[clean]
  if (!title) return null
  return {
    title,
    description: seo[clean] ?? seo['/'],
    noindex: clean === '/styleguide',
  }
}
