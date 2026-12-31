/** Brand images drawn from the scene: favicon, link preview, home-screen icon, vCard photo. Usage: npm run render:assets */
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'
import business from '../src/config/business.ts'
import { LIT, lampSvg, sceneSvg } from '../src/lib/scene.ts'

const root = path.resolve(import.meta.dirname, '..')
const brand = path.join(root, 'public', 'brand')
const font = (name, file) => `@font-face{font-family:${name};font-weight:200 800;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(root, 'node_modules', file)).toString('base64')})}`
const fonts = font('Marcellus', '@fontsource/marcellus/files/marcellus-latin-400-normal.woff2') + font('Bricolage', '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2')
const icon = (size, r = 0) => `<svg width="${size}" height="${size}" viewBox="0 0 390 390" style="border-radius:${r}px;background:#D6D1AE"><g transform="translate(0 22)">${sceneSvg('i')}</g></svg>`
// Small sizes: the lamp alone stays readable.
const small = (size, r) => `<svg width="${size}" height="${size}" viewBox="196 20 220 220" style="border-radius:${r}px;background:#26271C"><path d="M269 112H343L400 250H212Z" fill="#FFDF8E"/>${lampSvg({ ...LIT, lamp: '#FBF5DC' })}</svg>`

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' })
const shot = async (width, height, html, file, options = {}) => {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.setContent(`<style>${fonts}body{margin:0}svg{display:block}</style>${html}`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: path.join(brand, file), ...options })
}
const jpeg = { type: 'jpeg', quality: 90 }
await Promise.all([
  shot(1200, 630, `<div style="position:relative;height:630px;overflow:hidden;background:#D6D1AE;color:#26271C">
    <svg width="680" viewBox="0 0 390 340" style="position:absolute;left:510px;top:30px;overflow:visible">${sceneSvg('o')}</svg>
    <div style="position:absolute;left:72px;top:120px;font:150px/0.95 Marcellus;letter-spacing:-.02em">Aura<br>Home</div>
    <div style="position:absolute;left:78px;top:450px;font:500 31px/1.4 Bricolage">${business.company.activity}<br>${business.contact.phoneDisplay}</div></div>`, 'og-image.jpg', jpeg),
  shot(180, 180, icon(180), 'apple-touch-icon.png'),
  shot(96, 96, small(96, 20), 'favicon.png', { omitBackground: true }),
  shot(400, 400, icon(400), 'contact.jpg', jpeg),
])
await browser.close()
