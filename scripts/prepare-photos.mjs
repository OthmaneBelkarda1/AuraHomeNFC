/** source-photos/ → public/images/ (WebP). Usage: npm run photos */
import sharp from 'sharp'
const out = (n) => `public/images/${n}.webp`
const cover = { trio: 'right', chevet: 'right', lavabo: 'centre', diego: 'centre', dayton: 'centre', luna: 'centre', chaussure: 'centre', anka: 'south', bala: 'centre', akel: 'centre', babel: 'south', coulissante: 'south', poli: 'centre' }
const ext = { diego: 'webp', dayton: 'webp' }
await Promise.all(
  Object.entries(cover).map(async ([n, position]) => {
    let img = sharp(`source-photos/${n}.${ext[n] ?? 'jpg'}`)
    if (n === 'poli') img = sharp(await img.trim({ background: '#ffffff', threshold: 12 }).toBuffer())
    await img.resize(900, 1125, { fit: 'cover', position }).webp({ quality: 78 }).toFile(out(n))
  }),
)
await sharp('source-photos/diva.jpg').resize(900).webp({ quality: 80 }).toFile(out('diva'))
