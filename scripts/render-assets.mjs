/** Brand images from the logo and the living room photo: favicon, link preview, home-screen icon, vCard photo. Usage: npm run render:assets */
import sharp from 'sharp'
import path from 'node:path'

const at = (p) => path.join(import.meta.dirname, '..', p)
const logo = at('source-photos/logo.webp')
const PAPER = '#F4F4E3'
const paper = (width, height, background = PAPER) => sharp({ create: { width, height, channels: 4, background } })
const wide = (w) => sharp(logo).resize(w).png().toBuffer()
// The "A" of the logo, for small sizes.
const letter = async (h) => sharp(await sharp(logo).extract({ left: 38, top: 0, width: 86, height: 120 }).png().toBuffer()).trim().resize({ height: h }).png().toBuffer()

const room = await sharp(at('source-photos/hero.jpg')).resize({ height: 630 }).extract({ left: 0, top: 0, width: 1200, height: 630 }).toBuffer()
await Promise.all([
  sharp(room).composite([{ input: await paper(500, 630).composite([{ input: await wide(420) }]).png().toBuffer(), left: 0, top: 0 }]).jpeg({ quality: 88 }).toFile(at('public/brand/og-image.jpg')),
  paper(400, 400).composite([{ input: await wide(340) }]).flatten({ background: PAPER }).jpeg({ quality: 92 }).toFile(at('public/brand/contact.jpg')),
  paper(180, 180).composite([{ input: await letter(104) }]).png().toFile(at('public/brand/apple-touch-icon.png')),
  paper(96, 96).composite([{ input: await letter(64) }]).png().toFile(at('public/brand/favicon.png')),
])
