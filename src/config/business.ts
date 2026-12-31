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
  products: [
    { name: 'Meuble Luna rotatif', photo: '/images/luna.webp' },
    { name: 'Meuble chaussure', photo: '/images/chaussure.webp' },
    { name: 'Buffet TV Akel', photo: '/images/akel.webp' },
    { name: 'Armoire coulissante', photo: '/images/coulissante.webp' },
    { name: 'Meuble Anka cuisine', photo: '/images/anka.webp' },
    { name: 'Commode Babel', photo: '/images/babel.webp' },
    { name: 'Meuble d’entrée Poli', photo: '/images/poli.webp' },
    { name: 'Meuble Bala cuisine', photo: '/images/bala.webp' },
    { name: 'Chevet Galata', photo: '/images/galata.webp' },
    { name: 'Armoire Diva', photo: '/images/diva.webp', contain: true },
  ],
  // Les cinq catégories mises en avant sur le site.
  categories: [
    { name: 'Meuble chaussure', photo: '/images/trio.webp' },
    { name: 'Table de chevet', photo: '/images/chevet.webp' },
    { name: 'Meuble lavabo LED', photo: '/images/lavabo.webp' },
    { name: 'Table à manger', photo: '/images/dayton.webp' },
    { name: 'Commode', photo: '/images/diego.webp' },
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
