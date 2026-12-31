import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Globe, MapPin, Phone, Share2 } from 'lucide-react'
import business from '../config/business'
import { telLink, whatsappLink } from '../lib/links'
import { SCENE_H, SCENE_W, chaiseSvg, lampSvg, lightSvg } from '../lib/scene'
import { SocialIcon, WhatsAppIcon } from './ui/icons'
import SaveContactButton from './SaveContactButton'
import './hero.css'

const COLORS = { frame: 'var(--frame)', cloth: 'var(--cloth)', clothDark: 'var(--cloth-dark)', lamp: 'var(--lamp)' }
const LIGHT = { __html: lightSvg('l') }
const FURNITURE = { __html: chaiseSvg(COLORS) + lampSvg(COLORS) }
const MAX_PULL = 46

/** Lamp cord: pull it, tap it, or press Enter. */
function Cord({ on, toggle }: { on: boolean; toggle: () => void }) {
  const [pull, setPull] = useState(0)
  const start = useRef<number | null>(null)
  const dragged = useRef(false)

  const move = (e: PointerEvent) => {
    if (start.current === null) return
    const dy = Math.max(0, Math.min(MAX_PULL, e.clientY - start.current))
    if (dy > 6) dragged.current = true
    setPull(dy)
  }
  const end = (cancelled: boolean) => {
    if (start.current === null) return
    start.current = null
    if (!cancelled && pull > 20) toggle()
    setPull(0)
  }
  return (
    <button
      type="button"
      className="cord"
      data-held={pull > 0}
      style={{ '--pull': `${pull}px` } as React.CSSProperties}
      aria-label={on ? 'Éteindre la lampe' : 'Allumer la lampe'}
      onPointerDown={(e) => {
        start.current = e.clientY
        dragged.current = false
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={move}
      onPointerUp={() => end(false)}
      onPointerCancel={() => end(true)}
      onClick={() => !dragged.current && toggle()}
      onKeyDown={() => (dragged.current = false)}
    >
      <span className="cord-line" />
      <span className="cord-knob" />
    </button>
  )
}

export default function Hero({ onShare }: { onShare: () => void }) {
  const [on, setOn] = useState(true)
  const [used, setUsed] = useState(false)
  const { contact, social, company } = business

  useEffect(() => {
    document.documentElement.dataset.light = on ? 'on' : 'off'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', on ? '#D6D1AE' : '#191B15')
  }, [on])

  const toggle = () => {
    navigator.vibrate?.(12)
    setOn((v) => !v)
    setUsed(true)
  }
  const small = 'pressable flex min-h-[64px] flex-col items-center justify-center gap-1.5 text-[12px] max-[359px]:text-[10.5px] font-medium text-plum'

  return (
    <header className="hero">
      <div className="scene">
        <svg className="scene-art" viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} aria-hidden>
          <g className="scene-light" dangerouslySetInnerHTML={LIGHT} />
          <g dangerouslySetInnerHTML={FURNITURE} />
        </svg>
        <h1 className="wordmark">
          Aura <br />
          Home
        </h1>
        <Cord on={on} toggle={toggle} />
        <p className="cord-hint" data-hidden={used}>
          Tirez le cordon
        </p>
      </div>

      <div className="hero-contact">
        <p className="text-[19px] leading-snug font-medium text-balance">
          {company.activity}. {company.slogan}
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <a className="btn btn-main" href={whatsappLink(contact.whatsapp, 'Bonjour Aura Home, je voudrais un renseignement.')} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={21} /> WhatsApp
          </a>
          <a className="btn btn-main" href={telLink(contact.phone)} aria-label={`Appeler le ${contact.phoneDisplay}`}>
            <Phone size={18} strokeWidth={2} /> Appeler
          </a>
          <SaveContactButton className="col-span-2" />
        </div>
        <nav aria-label="Liens" className="mt-2 flex justify-between [&>*]:flex-1">
          {social.map((s) => (
            <a key={s.icon} className={small} href={s.url} target="_blank" rel="noopener noreferrer">
              <SocialIcon name={s.icon} size={22} /> {s.label}
            </a>
          ))}
          {contact.mapsUrl && (
            <a className={small} href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Voir Aura Home sur Google Maps">
              <MapPin size={22} strokeWidth={1.7} /> Maps
            </a>
          )}
          {contact.website && (
            <a className={small} href={contact.website} target="_blank" rel="noopener noreferrer">
              <Globe size={22} strokeWidth={1.7} /> Boutique
            </a>
          )}
          <button type="button" className={small} onClick={onShare}>
            <Share2 size={22} strokeWidth={1.7} /> Partager
          </button>
        </nav>
      </div>
    </header>
  )
}
