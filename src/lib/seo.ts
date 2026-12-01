import { brand } from '../content'

/*
  Everything a search engine or a link preview reads about the site. The tags
  are updated on every navigation from here; `index.html` carries the same home
  values because preview scrapers (WhatsApp, X, Facebook) do not run JavaScript.
*/

/**
 * The public origin. When the studio moves to its own domain, change this line,
 * `index.html`, `public/robots.txt` and `public/sitemap.xml`.
 */
export const siteOrigin = 'https://nexora-digital-topaz.vercel.app'

export const socialImage = '/images/og-inovavexa.jpg'
export const socialImageAlt = 'Símbolo da Inovavexa Studio sobre um céu noturno roxo.'

export function absoluteUrl(path: string) {
  const clean = path.split('#')[0].split('?')[0] || '/'
  return siteOrigin + (clean.startsWith('/') ? clean : `/${clean}`)
}

/** `Serviços | Inovavexa Studio`, except on the home page. */
export function pageTitle(title: string) {
  return title === brand.name ? `${brand.name}: criação de sites` : `${title} | ${brand.name}`
}

function meta(attribute: 'name' | 'property', key: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attribute, key)
    document.head.appendChild(el)
  }
  return el
}

function canonical() {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.rel = 'canonical'
    document.head.appendChild(el)
  }
  return el
}

type PageMeta = {
  title: string
  description: string
  /** The route path the page lives at, without the query string. */
  path: string
  /** Keeps the page out of search results (404 and the style guide). */
  noindex?: boolean
}

export function applyMeta({ title, description, path, noindex }: PageMeta) {
  const full = pageTitle(title)
  const url = absoluteUrl(path)
  const image = siteOrigin + socialImage

  document.title = full
  meta('name', 'description').content = description
  meta('name', 'robots').content = noindex ? 'noindex, nofollow' : 'index, follow'

  meta('property', 'og:type').content = 'website'
  meta('property', 'og:site_name').content = brand.name
  meta('property', 'og:locale').content = 'pt_BR'
  meta('property', 'og:title').content = full
  meta('property', 'og:description').content = description
  meta('property', 'og:url').content = url
  meta('property', 'og:image').content = image
  meta('property', 'og:image:width').content = '1200'
  meta('property', 'og:image:height').content = '630'
  meta('property', 'og:image:alt').content = socialImageAlt

  meta('name', 'twitter:card').content = 'summary_large_image'
  meta('name', 'twitter:title').content = full
  meta('name', 'twitter:description').content = description
  meta('name', 'twitter:image').content = image

  canonical().href = url
}
