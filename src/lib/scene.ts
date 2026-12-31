/** The chaise longue and floor lamp of the Aura Home logo. Shared by the page, the PDF card and the brand images. */
export const SCENE_W = 390
export const SCENE_H = 340

export interface SceneColors { frame: string; cloth: string; clothDark: string; lamp: string }

const FRAME = 'fill="none" stroke-linecap="round" stroke-linejoin="round"'

export const chaiseSvg = (c: SceneColors) => `
  <path d="M45 206C54 162 88 160 104 170C122 182 124 202 150 209C186 219 214 200 250 210V263H92C66 256 50 236 45 206Z" fill="${c.cloth}"/>
  <path d="M84 238C110 226 200 228 250 234L250 262H98C92 256 86 248 84 238Z" fill="${c.clothDark}"/>
  <path d="M74 190C86 200 94 216 98 232M104 184C110 200 118 216 124 229" ${FRAME} stroke="${c.clothDark}" stroke-width="2"/>
  <path d="M42 204C32 196 36 182 48 184C58 186 54 198 47 195M48 184C60 162 88 160 104 170C122 182 124 202 150 209C186 219 214 200 250 210" ${FRAME} stroke="${c.frame}" stroke-width="6"/>
  <path d="M43 204C50 236 66 256 92 263H252" ${FRAME} stroke="${c.frame}" stroke-width="7"/>
  <path d="M250 210V263" ${FRAME} stroke="${c.frame}" stroke-width="6"/>
  <path d="M96 264C92 280 110 284 104 302C102 308 94 307 95 301M238 264C242 280 224 284 230 302C232 308 240 307 239 301" ${FRAME} stroke="${c.frame}" stroke-width="6"/>`

export const lampSvg = (c: SceneColors) => `
  <path d="M306 112V288M306 288C292 288 284 294 282 303M306 288C320 288 328 294 330 303M306 288V303" ${FRAME} stroke="${c.lamp}" stroke-width="5"/>
  <circle cx="281" cy="304" r="4" fill="${c.lamp}"/><circle cx="306" cy="305" r="4" fill="${c.lamp}"/><circle cx="331" cy="304" r="4" fill="${c.lamp}"/>
  <path d="M286 50H326L345 112H267Z" fill="${c.lamp}"/>`

/** Light of the lamp: cone, halo above the shade, pool on the floor. `id` keeps gradients unique in a page. */
export const lightSvg = (id: string, light = '#FFE9A8') => `
  <defs>
    <linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${light}" stop-opacity=".95"/><stop offset="1" stop-color="${light}" stop-opacity=".12"/></linearGradient>
    <linearGradient id="${id}u" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${light}" stop-opacity=".8"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></linearGradient>
    <radialGradient id="${id}h"><stop offset="0" stop-color="${light}" stop-opacity=".75"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="306" cy="110" rx="260" ry="210" fill="url(#${id}h)"/>
  <path d="M288 50H324L372 -60H240Z" fill="url(#${id}u)"/>
  <path d="M269 112H343L440 305H60Z" fill="url(#${id}c)"/>
  <ellipse cx="230" cy="306" rx="215" ry="20" fill="${light}" opacity=".6"/>`

export const LIT: SceneColors = { frame: '#A8741A', cloth: '#F4EFE0', clothDark: '#D9D0B8', lamp: '#26271C' }
export const sceneSvg = (id: string, c: SceneColors = LIT) => lightSvg(id) + chaiseSvg(c) + lampSvg(c)
