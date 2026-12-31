import { Globe, Phone, Share2 } from 'lucide-react'
import type { ReactNode } from 'react'
import business from '../config/business'
import { telLink, whatsappLink } from '../lib/links'
import { BRAND_COLORS, MapsIcon, SocialIcon, WhatsAppIcon } from './ui/icons'
import HouseScene from './HouseScene'
import SaveContactButton from './SaveContactButton'
import './hero.css'

/** Icon in a circle; `brand` fills it with the official colour of the app. */
const Round = ({ children, brand }: { children: ReactNode; brand?: string }) => (
  <span className={brand ? 'round round-brand' : 'round'} style={brand ? { background: brand } : undefined}>
    {children}
  </span>
)

export default function Hero({ onShare }: { onShare: () => void }) {
  const { contact, social, company } = business
  const blank = { target: '_blank', rel: 'noopener noreferrer' }
  return (
    <header className="hero">
      <HouseScene />
      <div className="hero-contact">
        <div className="logo">
          <img className="logo-name" src="/brand/logo.webp" alt="Aura Home, élégance et confort" width={761} height={202} fetchPriority="high" />
          <img className="logo-line" src="/brand/logo.webp" alt="" width={761} height={202} />
        </div>
        <h1 className="title">{company.activity}</h1>
        <p>{company.slogan}</p>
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
              <Round brand={BRAND_COLORS[s.icon]}>
                <SocialIcon name={s.icon} size={24} />
              </Round>
              {s.label}
            </a>
          ))}
          {contact.mapsUrl && (
            <a href={contact.mapsUrl} {...blank}>
              <Round brand="#fff">
                <MapsIcon size={27} />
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
