import business from '../config/business'
import { telLink, whatsappLink } from '../lib/links'

/** Retail or wholesale, then the number. */
export default function Closing() {
  const { contact } = business
  const offers = [
    { title: 'Acheter au détail', text: 'Livraison chez vous, partout au Maroc.', message: 'Bonjour Aura Home, je voudrais commander un meuble. Ma ville : ' },
    { title: 'Acheter en gros', text: 'Mobilier importé de Turquie, pour les revendeurs.', message: 'Bonjour Aura Home, je suis revendeur et je voudrais vos conditions pour un achat en gros.' },
  ]
  return (
    <footer className="mx-auto max-w-[900px] px-6 pt-15 pb-safe text-center">
      <h2 className="title">Pour vous ou votre magasin</h2>
      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        {offers.map((o) => (
          <a key={o.title} href={whatsappLink(contact.whatsapp, o.message)} target="_blank" rel="noopener noreferrer" className="border border-line bg-surface px-6 py-8 transition-colors hover:border-plum">
            <span className="block font-logo text-[28px] leading-tight">{o.title}</span>
            <span className="mx-auto mt-2 block max-w-[26ch] text-[16px] text-balance leading-normal text-muted">{o.text}</span>
          </a>
        ))}
      </div>
      <img src="/brand/logo.webp" alt="" width={761} height={202} loading="lazy" className="mx-auto mt-14 w-[210px]" />
      <a href={telLink(contact.phone)} className="mt-6 mb-10 inline-block text-[26px] font-medium whitespace-nowrap">
        {contact.phoneDisplay}
      </a>
    </footer>
  )
}
