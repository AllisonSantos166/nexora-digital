/*
  One-off: turns the catalog art exported from the studio's Drive folder into
  small square WebP cards. Run with `node scripts/catalog-images.mjs <folder>`.
  The output lives in public/images/catalog and is committed; this script only
  has to run again if the art changes.
*/
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'

import sharp from 'sharp'

const source = process.argv[2] ?? '/tmp/drive'
const out = join(process.cwd(), 'public/images/catalog')

/*
  The six website artworks carry a printed title band across the top ("04.
  Inovexa Business" plus its tagline). The cards already print that name, so
  `trimBand` cuts the band off and leaves the laptop photo alone.
*/
/* The third value is the share of the artwork's height to cut from the top. */
const jobs = [
  ['00.jpg', '01-start', 0.24],
  ['01.jpg', '02-essential', 0.24],
  ['02.jpg', '03-plus', 0.24],
  ['03.jpg', '04-business', 0.3], // taller band: it also carries the "Mais recomendado" pill
  ['04.jpg', '05-pro', 0.25],
  ['05.jpg', '06-prime', 0.24],
  ['11.jpg', '07-mousepad', 0],
  ['06.jpg', '08-deskpad', 0],
  ['12.jpg', '09-polo', 0],
  ['24.jpg', '10-uniforme', 0],
]

await mkdir(out, { recursive: true })

for (const [file, name, trim] of jobs) {
  let image = sharp(join(source, file))
  if (trim > 0) {
    const { width, height } = await image.metadata()
    const top = Math.round(height * trim)
    image = image.extract({ left: 0, top, width, height: height - top })
  }
  const info = await image.resize(600, 600, { fit: 'cover', position: 'centre' }).webp({ quality: 74, effort: 5 }).toFile(join(out, `${name}.webp`))
  console.log(`${name}.webp  ${Math.round(info.size / 1024)} KB`)
}
