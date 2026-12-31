import { useRef, useState } from 'react'
import business from '../config/business'
import type { Piece } from '../config/types'
import { whatsappLink } from '../lib/links'
import { WhatsAppIcon } from './ui/icons'
import './rooms.css'

const { rooms, contact } = business

/** Loads a photo; settles even when it fails, so the doors always open again. */
const load = (src: string) =>
  new Promise<void>((done) => {
    const img = new Image()
    img.onload = img.onerror = () => done()
    img.src = src
    window.setTimeout(done, 4000)
  })
const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms))

/** One frame closed by two sliding doors: they shut, the furniture changes, they open. */
export default function Rooms() {
  const [room, setRoom] = useState(0)
  const [piece, setPiece] = useState<Piece>(rooms[0].pieces[0])
  const [shown, setShown] = useState<Piece>(piece)
  const [closed, setClosed] = useState(false)
  const job = useRef(0)

  const show = async (next: Piece) => {
    if (next === piece) return
    const id = ++job.current
    setPiece(next)
    setClosed(true)
    await Promise.all([load(next.photo), wait(480)])
    if (id !== job.current) return
    setShown(next)
    setClosed(false)
  }

  return (
    <section className="rooms" aria-labelledby="rooms-title">
      <h2 id="rooms-title" className="title px-6">
        Ouvrez chaque pièce
      </h2>
      <div className="rooms-tabs" role="group" aria-label="Pièces de la maison">
        {rooms.map((r, i) => (
          <button
            key={r.name}
            type="button"
            className="chip"
            aria-pressed={i === room}
            onClick={(e) => {
              setRoom(i)
              void show(r.pieces[0])
              e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
            }}
          >
            {r.name}
          </button>
        ))}
      </div>

      <div className="rooms-body">
        <div className="frame" data-closed={closed}>
          <img src={shown.photo} alt={shown.name} width={900} height={1125} loading="lazy" className={shown.contain ? 'object-contain' : 'object-cover'} />
          <span className="door door-l" />
          <span className="door door-r" />
        </div>
        <div className="rooms-side">
          <ul>
            {rooms[room].pieces.map((p) => (
              <li key={p.name}>
                <button type="button" className="piece" aria-pressed={p === piece} onClick={() => show(p)}>
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
          <a className="btn btn-main mt-5" href={whatsappLink(contact.whatsapp, `Bonjour Aura Home, je suis intéressé(e) par : ${piece.name}. Quel est son prix ?`)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={20} /> Demander le prix
          </a>
        </div>
      </div>
    </section>
  )
}
