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
  Every artwork is used whole: the printed title ("04. Inovexa Business") is
  part of the catalog piece, and "Inovexa" is the product line the studio
  sells, so nothing is cut away from the top.
*/
const jobs = [
  ['00.jpg', '01-start'],
  ['01.jpg', '02-essential'],
  ['02.jpg', '03-plus'],
  ['03.jpg', '04-business'],
  ['04.jpg', '05-pro'],
  ['05.jpg', '06-prime'],
  ['11.jpg', '07-mousepad'],
  ['06.jpg', '08-deskpad'],
  ['12.jpg', '09-polo'],
  ['24.jpg', '10-uniforme'],
]

await mkdir(out, { recursive: true })

for (const [file, name] of jobs) {
  const info = await sharp(join(source, file)).resize(600, 600, { fit: 'cover', position: 'centre' }).webp({ quality: 74, effort: 5 }).toFile(join(out, `${name}.webp`))
  console.log(`${name}.webp  ${Math.round(info.size / 1024)} KB`)
}
