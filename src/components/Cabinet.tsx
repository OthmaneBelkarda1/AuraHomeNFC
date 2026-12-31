import { useEffect, useRef, useState } from 'react'
import { WhatsAppIcon } from './ui/icons'
import { whatsappLink } from '../lib/links'
import business from '../config/business'
import './cabinet.css'

const SHELVES = [0, 1, 2, 3, 4]
/** What stands on each shelf: [width, height, colour] in px. */
const FRONT = [
  [[34, 26, '#C98A3B'], [22, 32, '#E8DDC4']],
  [[20, 34, '#A8481B'], [20, 30, '#D9B45A'], [20, 34, '#6E7B4F']],
  [[46, 22, '#D9C49A']],
  [[18, 38, '#E8DDC4'], [28, 26, '#8C5A2B']],
  [[30, 34, '#F1EBDC'], [26, 30, '#F1EBDC']],
] as const
const BACK = [
  [[19, 28, '#A8481B'], [19, 28, '#D9B45A'], [19, 28, '#6E7B4F']],
  [[19, 28, '#8C5A2B'], [19, 28, '#E8DDC4'], [19, 28, '#A8481B']],
  [[19, 28, '#D9B45A'], [19, 28, '#6E7B4F'], [19, 28, '#C98A3B']],
  [[19, 28, '#E8DDC4'], [19, 28, '#A8481B'], [19, 28, '#8C5A2B']],
  [[19, 28, '#6E7B4F'], [19, 28, '#C98A3B'], [19, 28, '#D9B45A']],
] as const

function Side({ items, back }: { items: typeof FRONT | typeof BACK; back?: boolean }) {
  return (
    <div className={`cab-half ${back ? 'cab-half-back' : ''}`}>
      <div className="cab-face cab-inner" />
      {SHELVES.map((i) => (
        <div key={i} className="cab-level">
          <div className="cab-face cab-shelf" style={{ '--i': i } as React.CSSProperties} />
          <div className="cab-face cab-lip" style={{ '--i': i } as React.CSSProperties} />
          {/* Left side (behind the door), then right side. */}
          {[items[(i + 2) % 5], items[i]].map((row, side) => (
            <div key={side} className="cab-row" style={{ '--i': i, left: side ? '51%' : '2%' } as React.CSSProperties}>
              {row.map(([w, h, c], k) => (
                <i key={k} style={{ width: w, height: h, background: c }} />
              ))}
            </div>
          ))}
        </div>
      ))}
      <div className="cab-face cab-door">
        <b />
      </div>
    </div>
  )
}

/** The revolving kitchen cabinet, in real proportions (90 × 45 × 173 cm). Drag to turn, tap to slide its doors. */
export default function Cabinet() {
  const box = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const s = useRef({ angle: -32, speed: 0, held: false, touched: false, x: 0, moved: 0 })
  const [open, setOpen] = useState(false)
  const [oak, setOak] = useState(false)

  const paint = () => {
    const { angle } = s.current
    const el = box.current
    if (!el) return
    el.style.setProperty('--ry', `${angle}deg`)
    // The lamp stands to the right: faces turned away from it get darker.
    ;[0, 90, 180, 270].forEach((f, i) => {
      const facing = Math.cos(((angle + f - 35) * Math.PI) / 180)
      el.style.setProperty(`--s${i}`, `${Math.round(24 - facing * 24)}%`)
    })
    stage.current?.setAttribute('aria-valuenow', String(((Math.round(angle) % 360) + 360) % 360))
  }

  useEffect(() => {
    paint()
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let last = 0
    const tick = (t: number) => {
      const dt = Math.min(40, t - last)
      last = t
      const v = s.current
      if (!v.held) {
        if (!v.touched && !calm) v.angle += dt * 0.022
        else if (Math.abs(v.speed) > 0.004 && !calm) {
          v.angle += v.speed * dt
          v.speed *= Math.pow(0.996, dt)
        }
      }
      paint()
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(stage.current!)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  const lastMove = useRef(0)
  return (
    <section className="cab" aria-labelledby="cab-title">
      <div className="cab-text">
        <h2 id="cab-title" className="title">
          Il tourne sur lui-même
        </h2>
        <p className="mt-3 text-[17px] leading-relaxed text-muted">Le meuble de cuisine rotatif : deux faces de rangement, rotation à 360°. Faites-le tourner du doigt.</p>
      </div>

      <div
        ref={stage}
        className="cab-stage"
        role="slider"
        tabIndex={0}
        aria-label="Tourner le meuble"
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={0}
        onKeyDown={(e) => {
          const d = e.key === 'ArrowLeft' ? -15 : e.key === 'ArrowRight' ? 15 : 0
          if (!d) return
          e.preventDefault()
          Object.assign(s.current, { touched: true, speed: 0, angle: s.current.angle + d })
          paint()
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          Object.assign(s.current, { held: true, touched: true, x: e.clientX, moved: 0, speed: 0 })
          lastMove.current = e.timeStamp
        }}
        onPointerMove={(e) => {
          const v = s.current
          if (!v.held) return
          const dx = e.clientX - v.x
          const dt = Math.max(1, e.timeStamp - lastMove.current)
          v.x = e.clientX
          v.moved += Math.abs(dx)
          v.angle += dx * 0.6
          v.speed = Math.max(-0.9, Math.min(0.9, (dx * 0.6) / dt))
          lastMove.current = e.timeStamp
        }}
        onPointerUp={(e) => {
          const v = s.current
          v.held = false
          if (e.timeStamp - lastMove.current > 80) v.speed = 0
          if (v.moved < 6) setOpen((o) => !o)
        }}
        onPointerCancel={() => Object.assign(s.current, { held: false })}
      >
        <div className="cab-shadow" />
        <div ref={box} className="cab-box" data-open={open} data-oak={oak}>
          <div className="cab-face cab-left" />
          <div className="cab-face cab-right" />
          <div className="cab-face cab-top" />
          <div className="cab-face cab-bottom" />
          <Side items={FRONT} />
          <Side items={BACK} back />
        </div>
      </div>

      <div className="cab-controls">
        <div className="flex flex-wrap items-center gap-2.5">
          <button type="button" className="chip" aria-pressed={open} onClick={() => setOpen((o) => !o)}>
            {open ? 'Refermer les portes' : 'Coulisser les portes'}
          </button>
          <button type="button" className="chip" aria-pressed={!oak} onClick={() => setOak(false)}>
            <i className="dot" style={{ background: '#45484B' }} /> Anthracite
          </button>
          <button type="button" className="chip" aria-pressed={oak} onClick={() => setOak(true)}>
            <i className="dot" style={{ background: '#C2925A' }} /> Bois
          </button>
        </div>
        <p className="mt-4 text-[15px] text-muted">Hauteur 173 cm, largeur 90 cm, profondeur 45 cm.</p>
        <a
          className="btn btn-main mt-4"
          href={whatsappLink(business.contact.whatsapp, `Bonjour Aura Home, je suis intéressé(e) par le meuble de cuisine rotatif 360°, finition ${oak ? 'bois' : 'anthracite'}. Quel est son prix ?`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={20} /> Demander le prix
        </a>
      </div>
    </section>
  )
}
