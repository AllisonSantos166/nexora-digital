// Strips files the Sites uploader refuses (hidden files and source maps)
// from the build output, so `deploy.json` can point straight at dist/.
import { readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// The main stylesheet is 13 kB and blocks first paint. Inlining it into the
// HTML removes the render-blocking request: one fewer round trip on the
// critical path, which is what Lighthouse measures as TBT/FCP.
function inlineCss() {
  const index = new URL('../dist/client/index.html', import.meta.url)
  const html = readFileSync(index, 'utf8')
  const match = html.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
  if (!match) return
  const cssPath = join(new URL('../dist/client', import.meta.url).pathname, match[1].replace(/^\//, ''))
  const css = readFileSync(cssPath, 'utf8')
  const tag = `<style>${css}</style>`
  writeFileSync(index, html.replace(match[0], tag))
}

function clean(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    // `.well-known` is public by design (the agent catalogue lives there), so
    // it is the one dot directory that survives the sweep below.
    if (name === '.well-known') {
      if (statSync(path).isDirectory()) clean(path)
      continue
    }
    if (name.startsWith('.') || name.endsWith('.map')) {
      rmSync(path, { recursive: true, force: true })
      continue
    }
    if (statSync(path).isDirectory()) clean(path)
  }
}

clean(new URL('../dist', import.meta.url).pathname)
inlineCss()
