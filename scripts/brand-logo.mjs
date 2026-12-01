/*
  One-off: takes the studio's logo lockup (logonova.png, a square export with
  the prism mark, the wordmark and the tagline on black) and keeps only the
  prism mark, on a square canvas, as the small WebP the header uses.
  Run with `node scripts/brand-logo.mjs <file>`.
*/
import sharp from 'sharp'

const source = process.argv[2] ?? '/tmp/drive/10.png'
const out = 'public/images/inovavexa-mark.webp'

// The mark sits above the wordmark; measured once from the exported artwork.
const box = { left: 415, top: 378, width: 430, height: 236 }

const info = await sharp(source)
  .extract(box)
  .resize(400, 220, { fit: 'contain', background: '#000000' })
  .webp({ quality: 86, effort: 5 })
  .toFile(out)

console.log(`${out}  ${Math.round(info.size / 1024)} KB`)
