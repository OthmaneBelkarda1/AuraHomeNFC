import business from '../config/business'
import { telLink, whatsappLink } from '../lib/links'

/** Retail or wholesale: two WhatsApp messages, then the number. */
export default function Closing() {
  const { contact } = business
  const link = (text: string) => whatsappLink(contact.whatsapp, text)
  const card = 'pressable flex flex-1 flex-col justify-between gap-6 rounded-[4px] p-6 min-h-[168px]'
  return (
    <footer className="mx-auto max-w-[1080px] px-6 pt-10 pb-safe">
      <h2 className="title">Une pièce ou un camion</h2>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a className={card} style={{ background: '#CB9D66', color: '#1F1A0E' }} href={link('Bonjour Aura Home, je voudrais commander un meuble pour chez moi. Ma ville : ')} target="_blank" rel="noopener noreferrer">
          <span className="text-[16px] leading-relaxed">Livré chez vous, partout au Maroc.</span>
          <span className="font-logo text-[27px] leading-tight">Acheter au détail</span>
        </a>
        <a className={card} style={{ background: '#45494C', color: '#F6F2E4' }} href={link('Bonjour Aura Home, je suis revendeur et je voudrais vos conditions pour un achat en gros.')} target="_blank" rel="noopener noreferrer">
          <span className="text-[16px] leading-relaxed">Mobilier importé de Turquie, pour les revendeurs.</span>
          <span className="font-logo text-[27px] leading-tight">Acheter en gros</span>
        </a>
      </div>
      <a href={telLink(contact.phone)} className="mt-12 mb-10 block text-center font-logo text-[clamp(30px,10.4vw,84px)] leading-none whitespace-nowrap">
        {contact.phoneDisplay}
      </a>
    </footer>
  )
}
