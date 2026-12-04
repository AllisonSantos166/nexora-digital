import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'

import { brand, catalog, catalogPlans } from './src/content'
import { pageMeta, staticPaths } from './src/lib/pageMeta'
import type { PageMeta } from './src/lib/pageMeta'
import { pageTitle, siteOrigin, socialImage, socialImageAlt } from './src/lib/seo'

/*
  Link previews are why this plugin exists. WhatsApp, Instagram and most
  crawlers do not run JavaScript, so tags set on navigation never reach them:
  every link used to open with the same generic card. This writes a real HTML
  file per route — same app, same assets — carrying that route's title,
  description and structured data.

  Vercel serves a static file before the SPA rewrite, so /catalogo and
  /catalogo/INV-WEB-003 open the file written here; anything else still falls
  back to the shell, exactly as before.
*/

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function headTags(path: string, meta: PageMeta) {
  const title = escapeHtml(pageTitle(meta.title))
  const description = escapeHtml(meta.description)
  const url = siteOrigin + path
  const image = siteOrigin + socialImage
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${meta.noindex ? 'noindex, nofollow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(brand.name)}" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(socialImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ].join('\n    ')
}

/** The plan page describes itself as a service with its reference price. */
function planSchema(path: string) {
  const code = path.split('/').pop()?.toUpperCase()
  const item = catalog.items.find((i) => i.code === code)
  if (!item) return ''
  const plan = catalogPlans[item.code]
  const url = siteOrigin + path
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `${item.name} (${item.code})`,
        serviceType: 'Criação de site',
        description: plan?.summary ?? item.body,
        url,
        provider: { '@type': 'Organization', name: brand.name, url: siteOrigin },
        areaServed: { '@type': 'Country', name: 'Brasil' },
        offers: {
          '@type': 'Offer',
          price: item.price,
          priceCurrency: 'BRL',
          availability: 'https://schema.org/InStock',
          url,
          description: 'Valor de referência do catálogo, confirmado no atendimento.',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${siteOrigin}/` },
          { '@type': 'ListItem', position: 2, name: 'Catálogo', item: `${siteOrigin}/catalogo` },
          { '@type': 'ListItem', position: 3, name: `${item.name} (${item.code})`, item: url },
        ],
      },
    ],
  })
}

function shellFor(shell: string, path: string) {
  const meta = pageMeta(path)
  if (!meta) return null

  // Line by line: the tags being replaced are one per line, and matching a
  // leading newline would leave the neighbour of a removed tag behind.
  const stripped = shell
    .replace(/^[ \t]*<!-- Link previews:[^\n]*-->[ \t]*\r?\n/gm, '')
    .replace(/^[ \t]*<title>[\s\S]*?<\/title>[ \t]*\r?\n/gm, '')
    .replace(/^[ \t]*<meta (?:name|property)="(?:description|robots|og:[a-z:_]+|twitter:[a-z]+)"[^>]*>[ \t]*\r?\n/gm, '')
    .replace(/^[ \t]*<link rel="canonical"[^>]*>[ \t]*\r?\n/gm, '')

  const schema = planSchema(path)
  const tags = headTags(path, meta) + (schema ? `\n    <script type="application/ld+json">${schema}</script>` : '')
  return stripped.replace(/(\n\s*)(<!-- O catálogo do site para agentes)/, `$1${tags}$1$2`)
}

function prerenderRoutes(): Plugin {
  return {
    name: 'inovavexa:prerender-routes',
    apply: 'build',
    // After the HTML has been processed, so the shell copied here is the final one.
    enforce: 'post',
    generateBundle(_options, bundle) {
      const asset = bundle['index.html']
      if (!asset || asset.type !== 'asset') return
      const shell = String(asset.source)

      const paths = [...staticPaths, ...catalog.items.map((item) => `/catalogo/${item.code}`)]
      for (const path of paths) {
        const html = shellFor(shell, path)
        if (!html || path === '/') continue
        const relative = path.replace(/^\//, '')
        // Both forms, so the address resolves whether the host serves a
        // directory index or expects the `.html` file.
        this.emitFile({ type: 'asset', fileName: `${relative}/index.html`, source: html })
        this.emitFile({ type: 'asset', fileName: `${relative}.html`, source: html })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflare(), prerenderRoutes()],
  server: { port: 5303, strictPort: false },
})
