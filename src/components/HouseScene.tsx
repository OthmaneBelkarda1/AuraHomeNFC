import { useEffect, useRef, type ReactNode } from 'react'
import './house.css'

/**
 * Animated line drawing at the top of the card: a house seen in section gets furnished.
 * The Aura Home truck parks, boxes go in, each piece lands in its room, the lights come on, the truck leaves.
 * CSS keyframes only; base styles are the finished picture. Paused off screen, still with reduced motion.
 */
const G = 226 // ground line
const F = 150 // upper floor
const CYCLE = 14 // s
const PIECES = 6
/** When piece i lands, in % of the cycle. */
const landsAt = (i: number) => 13 + i * 7

const KEYFRAMES = (() => {
  let css = ''
  for (let i = 0; i < PIECES; i++) {
    const p = landsAt(i)
    css += `@keyframes hs-piece-${i}{0%,${p}%{opacity:0;transform:translateY(-16px)}${p + 2}%{opacity:1;transform:none}${p + 2.8}%{transform:translateY(-2px)}${p + 3.6}%,94%{opacity:1;transform:none}98%,100%{opacity:0;transform:none}}
.hs-piece-${i}{animation:hs-piece-${i} ${CYCLE}s ease-out infinite}
@keyframes hs-box-${i}{0%,${p - 5}%{opacity:0;transform:translateX(52px)}${p - 4.5}%{opacity:1;transform:translateX(52px)}${p - 0.5}%{opacity:1;transform:none}${p}%,100%{opacity:0;transform:none}}
.hs-box-${i}{animation:hs-box-${i} ${CYCLE}s linear infinite}\n`
  }
  return css
})()

/** Deterministic pseudo-random numbers: same skyline on the server and in the browser. */
const rng = (seed: number) => () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
const CITY = (() => {
  const r = rng(23)
  const blocks: { x: number; w: number; h: number }[] = []
  const lights: { x: number; y: number; delay: string }[] = []
  for (let x = -8; x < 1210; ) {
    const w = 36 + Math.round(r() * 46)
    const h = 36 + Math.round(r() * 78)
    blocks.push({ x, w, h })
    for (let ly = G - h + 9; ly < G - 12; ly += 13) for (let lx = x + 7; lx < x + w - 8; lx += 11) if (r() < 0.14) lights.push({ x: lx, y: ly, delay: `${(-r() * 8).toFixed(2)}s` })
    x += w + 5 + Math.round(r() * 12)
  }
  return { blocks, lights }
})()

const Piece = ({ i, children }: { i: number; children: ReactNode }) => <g className={`hs-piece-${i}`}>{children}</g>

function Furniture() {
  return (
    <g className="hs-line">
      {/* Sofa */}
      <Piece i={0}>
        <path className="hs-olive" d="M470 212V196q0-6 6-6h44q6 0 6 6v16Z" />
        <path className="hs-olive" d={`M462 222V206q0-4 4-4t4 4v5h56v-5q0-4 4-4t4 4v16Z`} />
        <path className="hs-rust" d="M478 211l3-13 12 3-2 10Z" />
        <path d={`M467 222V${G}M529 222V${G}M498 211V222`} />
      </Piece>
      {/* Sideboard and plant */}
      <Piece i={1}>
        <path d={`M572 220V${G}M622 220V${G}`} />
        <path className="hs-oak" d="M566 200H628V221H566Z" />
        <path className="hs-olive" d="M569 203H596V218H569ZM598 203H625V218H598Z" />
        <path d="M612 200V194H620V200M616 194q-1-9-8-11M616 194q0-10 1-15M616 194q1-8 8-11" />
      </Piece>
      {/* Wardrobe with sliding door */}
      <Piece i={2}>
        <path className="hs-oak" d={`M600 96H652V${F}H600Z`} />
        <path d="M603 110H626M603 124H626M603 137H626M626 98V148" />
        <path className="hs-rust" d="M606 104h4v6h-4ZM613 118h5v6h-5Z" />
        <path className="hs-olive hs-door" d="M626 98H650V148H626Z" />
      </Piece>
      {/* Bed */}
      <Piece i={3}>
        <path className="hs-oak" d={`M460 118H465V${F}H460ZM465 140H532V146H465Z`} />
        <path className="hs-paper" d="M465 131H530q2 0 2 2v7H465Z" />
        <path className="hs-rust" d="M500 131H530q2 0 2 2v7H500Z" />
        <path className="hs-paper" d="M468 131v-3q0-2 2-2h11q2 0 2 2v3Z" />
        <path d={`M530 146V${F}`} />
      </Piece>
      {/* Chest of drawers and mirror */}
      <Piece i={4}>
        <path className="hs-oak" d="M546 126H582V146H546Z" />
        <path d={`M546 133H582M546 139.500H582M561 129.500H567M561 136.300H567M561 143H567M550 146L548 ${F}M578 146L580 ${F}`} />
        <circle className="hs-paper" cx="564" cy="110" r="10" />
      </Piece>
      {/* Shoe cabinet in the hall */}
      <Piece i={5}>
        <path className="hs-paper" d="M642 182H666V221H642Z" />
        <path className="hs-oak" d="M640 179H668V183H640Z" />
        <path d={`M654 183V221M651 200V204M657 200V204M645 221L643 ${G}M663 221L665 ${G}`} />
      </Piece>
    </g>
  )
}

function House() {
  return (
    <g className="hs-line hs-house">
      <path className="hs-paper" d={`M446 ${G}V86H690V${G}Z`} />
      <path className="hs-paper" d="M432 90L568 32L704 90Z" />
      <circle cx="568" cy="66" r="8" />
      <path d="M568 58V74M560 66H576" />
      <path className="hs-room" d="M446 90H690V150H446ZM446 154H690V226H446Z" />
      <path className="hs-glow" d="M546 172L520 226H586L560 172Z" />
      <path className="hs-strong" d={`M446 ${G}V90M690 90V184M446 ${F}H690M446 154H690M432 90L568 32L704 90Z`} />
      {/* Floor lamp, pictures */}
      <path d={`M553 172V${G}M547 ${G}H559`} />
      <path className="hs-ink" d="M548 160H558L563 172H543Z" />
      <path d="M476 166H494V180H476ZM500 166H518V180H500Z" />
    </g>
  )
}

function Truck() {
  const wheel = (x: number) => (
    <g transform={`translate(${x} ${G - 7})`}>
      <circle r="7" className="hs-ink" />
      <path d="M-4 0H4M0 -4V4" className="hs-spoke" />
    </g>
  )
  return (
    <g className="hs-truck hs-line">
      <path className="hs-paper hs-strong" d="M718 174H780V217H718Z" />
      <path className="hs-olive hs-strong" d="M780 188H795L805 202V217H780Z" />
      <path className="hs-paper" d="M785 192H793L800 202H785Z" />
      <text x="749" y="194" textAnchor="middle" className="hs-brand">
        AURA
      </text>
      <text x="749" y="205" textAnchor="middle" className="hs-brand">
        HOME
      </text>
      {wheel(734)}
      {wheel(790)}
    </g>
  )
}

export default function HouseScene() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let visible = true
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      el.toggleAttribute('data-paused', !visible)
    })
    io.observe(el)
    // The city moves slower than the house while scrolling.
    const onScroll = () => {
      if (!visible || raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        el.style.setProperty('--sy', String(Math.min(window.scrollY, 400)))
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className="hs" aria-hidden>
      <style>{KEYFRAMES}</style>
      <svg viewBox="0 0 1200 240" preserveAspectRatio="xMidYMax slice" className="hs-city">
        {CITY.blocks.map((b) => (
          <rect key={b.x} x={b.x} y={G - b.h} width={b.w} height={b.h} className="hs-block" />
        ))}
        {CITY.lights.map((l, i) => (
          <rect key={i} x={l.x} y={l.y} width="4" height="5" className="hs-twinkle" style={{ animationDelay: l.delay }} />
        ))}
      </svg>
      <svg viewBox="0 0 1200 240" preserveAspectRatio="xMidYMax slice">
        <House />
        <Furniture />
        {Array.from({ length: PIECES }, (_, i) => (
          <g key={i} className={`hs-box hs-box-${i}`}>
            <path className="hs-carton" d={`M672 ${G - 15}H690V${G}H672Z`} />
            <path className="hs-tape" d={`M681 ${G - 15}V${G - 9}`} />
          </g>
        ))}
        <path className="hs-ground" d={`M0 ${G}H1200`} />
        <Truck />
      </svg>
    </div>
  )
}
