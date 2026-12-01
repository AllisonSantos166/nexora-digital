// Builds the image link previews show and the favicons, from the brand art in
// public/images. Run with `node scripts/social-assets.mjs` after the logo or the
// background changes.
import sharp from 'sharp'

const out = new URL('../public/', import.meta.url).pathname
const mark = new URL('../public/images/inovavexa-mark.webp', import.meta.url).pathname
const background = new URL('../public/images/inovavexa-bg-1600.webp', import.meta.url).pathname

const CARD = { width: 1200, height: 630 }
const DARK = '#050208'

const glow = (width, height) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><defs><radialGradient id="g" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#3b1280" stop-opacity="0.5"/><stop offset="1" stop-color="${DARK}" stop-opacity="0.9"/></radialGradient></defs><rect width="${width}" height="${height}" fill="url(#g)"/></svg>`,
  )

/** The symbol, resized and placed in the middle of a canvas. */
async function icon(size, width) {
  const symbol = await sharp(mark).resize({ width }).toBuffer()
  const { width: w, height: h } = await sharp(symbol).metadata()
  return sharp({ create: { width: size, height: size, channels: 3, background: DARK } })
    .composite([{ input: symbol, left: Math.round((size - w) / 2), top: Math.round((size - h) / 2), blend: 'screen' }])
    .png()
}

const card = await sharp(background).resize(CARD.width, CARD.height, { fit: 'cover' }).modulate({ brightness: 0.5 }).toBuffer()
const symbol = await sharp(mark).resize({ width: 440 }).toBuffer()
const { width: sw, height: sh } = await sharp(symbol).metadata()

await sharp(card)
  .composite([
    { input: glow(CARD.width, CARD.height) },
    { input: symbol, left: Math.round((CARD.width - sw) / 2), top: Math.round((CARD.height - sh) / 2), blend: 'screen' },
  ])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(`${out}images/og-inovavexa.jpg`)

await (await icon(32, 28)).toFile(`${out}favicon-32.png`)
await (await icon(180, 156)).toFile(`${out}apple-touch-icon.png`)

console.log('social-assets: og-inovavexa.jpg, favicon-32.png, apple-touch-icon.png')
