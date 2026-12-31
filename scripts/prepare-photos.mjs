/** source-photos/ → public/images/ (WebP). Usage: npm run photos */
import sharp from 'sharp'
const out = (n) => `public/images/${n}.webp`
const cover = { trio: 'right', chevet: 'right', lavabo: 'centre', diego: 'centre', galata: 'south', dayton: 'centre', luna: 'centre', chaussure: 'centre', anka: 'south', bala: 'centre', akel: 'centre', babel: 'south', coulissante: 'south', poli: 'centre' }
const ext = { diego: 'webp', dayton: 'webp' }
await Promise.all(
  Object.entries(cover).map(async ([n, position]) => {
    let img = sharp(`source-photos/${n}.${ext[n] ?? 'jpg'}`)
    if (n === 'poli') img = sharp(await img.trim({ background: '#ffffff', threshold: 12 }).toBuffer())
    await img.resize(900, 1125, { fit: 'cover', position }).webp({ quality: 78 }).toFile(out(n))
  }),
)
// Living room: tall crop for phones, whole photo for wide screens.
await sharp('source-photos/hero.jpg').extract({ left: 560, top: 0, width: 1144, height: 1293 }).resize(1000, 1130).webp({ quality: 80 }).toFile(out('salon'))
await sharp('source-photos/hero.jpg').resize(2000).webp({ quality: 78 }).toFile(out('salon-large'))
await sharp('source-photos/logo.webp').webp({ lossless: true }).toFile('public/brand/logo.webp')
await sharp('source-photos/diva.jpg').resize(900).webp({ quality: 80 }).toFile(out('diva'))
