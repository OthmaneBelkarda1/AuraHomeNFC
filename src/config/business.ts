import type { BusinessConfig } from './types'

/** AURA HOME, mobilier turc. Sources : Instagram @aura.home.ma, page Facebook, aurahome.ma (voir README). */
export const business: BusinessConfig = {
  company: {
    name: 'Aura Home',
    activity: 'Mobilier turc, gros et détail',
    slogan: 'Livraison partout au Maroc.',
  },
  profile: { firstName: 'Aura', lastName: 'Home', photoJpeg: '/brand/contact.jpg' },
  contact: {
    phone: '+212708005700',
    phoneDisplay: '07 08 00 57 00',
    whatsapp: '212708005700',
    website: 'https://aurahome.ma',
    websiteDisplay: 'aurahome.ma',
    // Pas de Maps : la fiche (https://share.google/yQBfgSOGgzpCFRp5K) est celle du magasin de Berrechid, fermé le 31/12/2026.
    // Nouveau magasin : ajouter mapsUrl: 'https://…' ici, le bouton revient.
  },
  // Noms et photos : boutique en ligne aurahome.ma.
  rooms: [
    {
      name: 'Entrée',
      pieces: [
        { name: 'Trio meuble chaussure', photo: '/images/trio.webp' },
        { name: 'Meuble chaussure', photo: '/images/chaussure.webp' },
        { name: 'Meuble d’entrée Poli', photo: '/images/poli.webp' },
      ],
    },
    {
      name: 'Chambre',
      pieces: [
        { name: 'Chevet convertible en commode', photo: '/images/chevet.webp' },
        { name: 'Armoire Diva', photo: '/images/diva.webp', contain: true },
        { name: 'Armoire coulissante', photo: '/images/coulissante.webp' },
        { name: 'Commode Babel', photo: '/images/babel.webp' },
      ],
    },
    {
      name: 'Cuisine',
      pieces: [
        { name: 'Meuble Luna rotatif', photo: '/images/luna.webp' },
        { name: 'Meuble Anka', photo: '/images/anka.webp' },
        { name: 'Meuble Bala', photo: '/images/bala.webp' },
      ],
    },
    {
      name: 'Salon',
      pieces: [
        { name: 'Commode Diego', photo: '/images/diego.webp' },
        { name: 'Buffet et meuble TV Akel', photo: '/images/akel.webp' },
      ],
    },
    { name: 'Salle à manger', pieces: [{ name: 'Ensemble table Dayton', photo: '/images/dayton.webp' }] },
    { name: 'Salle de bain', pieces: [{ name: 'Meuble lavabo LED', photo: '/images/lavabo.webp' }] },
  ],
  share: {
    canonicalUrl: '',
    title: 'Aura Home, mobilier turc',
    text: 'Aura Home, mobilier turc en gros et au détail. Livraison partout au Maroc.',
  },
  social: [
    { label: 'Instagram', url: 'https://www.instagram.com/aura.home.ma', icon: 'instagram', handle: '@aura.home.ma' },
    { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61588419294258', icon: 'facebook' },
  ],
  seo: {
    title: 'Aura Home | Mobilier turc, gros et détail',
    description: 'Aura Home, mobilier turc en gros et au détail : armoires, commodes, meubles de cuisine, d’entrée et de salle de bain. Livraison partout au Maroc. 07 08 00 57 00.',
  },
}

export default business
