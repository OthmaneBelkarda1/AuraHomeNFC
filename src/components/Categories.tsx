import { useRef, useState } from 'react'
import business from '../config/business'
import { whatsappLink } from '../lib/links'
import { WhatsAppIcon } from './ui/icons'
import './categories.css'

const { categories, contact } = business

/** Settles even when a photo fails, so the doors always open again. */
const load = (src: string) =>
  new Promise<void>((done) => {
    const img = new Image()
    img.onload = img.onerror = () => done()
    img.src = src
    window.setTimeout(done, 4000)
  })
const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms))

/** The numbered list of the website. Choosing a line shuts two doors on the photo, then opens them on the next one. */
export default function Categories() {
  const [current, setCurrent] = useState(0)
  const [shown, setShown] = useState(0)
  const [closed, setClosed] = useState(false)
  const job = useRef(0)

  const show = async (i: number) => {
    if (i === current) return
    const id = ++job.current
    setCurrent(i)
    setClosed(true)
    await Promise.all([load(categories[i].photo), wait(480)])
    if (id !== job.current) return
    setShown(i)
    setClosed(false)
  }

  return (
    <section className="cats" aria-labelledby="cats-title">
      <div className="cats-in">
        <h2 id="cats-title" className="title">
          Parcourir les catégories
        </h2>
        <div className="cats-photo" data-closed={closed}>
          <img src={categories[shown].photo} alt={categories[shown].name} width={900} height={1125} loading="lazy" />
          <span className="door door-l" />
          <span className="door door-r" />
        </div>
        <div className="cats-list">
          <ol>
            {categories.map((c, i) => (
              <li key={c.name}>
                <button type="button" aria-pressed={i === current} onClick={() => show(i)}>
                  <i>0{i + 1}</i>
                  {c.name}
                </button>
              </li>
            ))}
          </ol>
          <a className="btn btn-light mt-7" href={whatsappLink(contact.whatsapp, `Bonjour Aura Home, je voudrais voir vos modèles et prix : ${categories[current].name}.`)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={20} /> Voir les modèles
          </a>
        </div>
      </div>
    </section>
  )
}
