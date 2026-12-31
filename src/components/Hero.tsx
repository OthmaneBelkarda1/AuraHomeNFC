import { Globe, MapPin, Phone, Share2 } from 'lucide-react'
import type { ReactNode } from 'react'
import business from '../config/business'
import { telLink, whatsappLink } from '../lib/links'
import { SocialIcon, WhatsAppIcon } from './ui/icons'
import SaveContactButton from './SaveContactButton'
import './hero.css'

const Round = ({ children }: { children: ReactNode }) => <span className="round">{children}</span>

export default function Hero({ onShare }: { onShare: () => void }) {
  const { contact, social, company } = business
  const blank = { target: '_blank', rel: 'noopener noreferrer' }
  return (
    <header className="hero">
      <div className="hero-bar">
        <img src="/brand/logo.webp" alt="Aura Home, élégance et confort" width={761} height={202} />
      </div>

      <div className="hero-room">
        <picture>
          <source media="(min-width: 900px)" srcSet="/images/salon-large.webp" />
          <img src="/images/salon.webp" alt="" width={1000} height={1130} fetchPriority="high" />
        </picture>
        <h1>
          Collection <br />
          de meubles
        </h1>
        {/* Two wardrobe doors slide open when the card is tapped. CSS only: it does not wait for JavaScript. */}
        <span className="leaf leaf-l" aria-hidden />
        <span className="leaf leaf-r" aria-hidden />
      </div>

      <div className="hero-contact">
        <p>
          {company.activity}. <br />
          {company.slogan}
        </p>
        <div className="hero-actions">
          <a className="btn btn-dark" href={whatsappLink(contact.whatsapp, 'Bonjour Aura Home, je voudrais un renseignement.')} {...blank}>
            <WhatsAppIcon size={21} /> WhatsApp
          </a>
          <a className="btn btn-light" href={telLink(contact.phone)} aria-label={`Appeler le ${contact.phoneDisplay}`}>
            <Phone size={18} strokeWidth={1.8} /> Appeler
          </a>
          <SaveContactButton className="col-span-2" />
        </div>
        <nav aria-label="Liens" className="hero-links">
          {social.map((s) => (
            <a key={s.icon} href={s.url} {...blank}>
              <Round>
                <SocialIcon name={s.icon} size={20} />
              </Round>
              {s.label}
            </a>
          ))}
          {contact.mapsUrl && (
            <a href={contact.mapsUrl} {...blank}>
              <Round>
                <MapPin size={20} strokeWidth={1.6} />
              </Round>
              Maps
            </a>
          )}
          {contact.website && (
            <a href={contact.website} {...blank}>
              <Round>
                <Globe size={20} strokeWidth={1.6} />
              </Round>
              Boutique
            </a>
          )}
          <button type="button" onClick={onShare}>
            <Round>
              <Share2 size={19} strokeWidth={1.6} />
            </Round>
            Partager
          </button>
        </nav>
      </div>
    </header>
  )
}
