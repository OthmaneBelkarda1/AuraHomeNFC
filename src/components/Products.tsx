import business from '../config/business'
import { whatsappLink } from '../lib/links'
import { WhatsAppIcon } from './ui/icons'
import './products.css'

/** The shop's furniture, swiped sideways on a phone. A tap asks for the price of that piece on WhatsApp. */
export default function Products() {
  return (
    <section className="products" aria-labelledby="products-title">
      <h2 id="products-title" className="title">
        Nos produits
      </h2>
      <ul>
        {business.products.map((p) => (
          <li key={p.name}>
            <a href={whatsappLink(business.contact.whatsapp, `Bonjour Aura Home, je suis intéressé(e) par : ${p.name}. Quel est son prix ?`)} target="_blank" rel="noopener noreferrer">
              <img src={p.photo} alt="" width={900} height={1125} loading="lazy" className={p.contain ? 'object-contain' : 'object-cover'} />
              <h3>{p.name}</h3>
              <span>
                <WhatsAppIcon size={17} /> Demander le prix
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
