/** All client data of the card lives in `business.ts`. No browser API here: also read at build time. */
export interface Piece {
  name: string
  /** Photo in /public, ratio 4:5. */
  photo: string
  /** Show the whole photo instead of filling the frame. */
  contain?: boolean
}

export interface BusinessConfig {
  company: { name: string; legalName?: string; activity: string; slogan: string }
  profile: { honorific?: string; firstName: string; lastName: string; role?: string; qualification?: string; photoJpeg?: string }
  contact: {
    /** E.164, e.g. "+212708005700". */
    phone: string
    phoneDisplay: string
    /** Digits only with country code (wa.me format). */
    whatsapp: string
    email?: string
    website?: string
    websiteDisplay?: string
    /** Google Maps link given by the client. */
    mapsUrl?: string
    geo?: { lat: number; lng: number }
    mapsCid?: string
    /** Hidden everywhere when absent. */
    address?: { street: string; details?: string; city: string; country: string; postalCode?: string }
  }
  orderUrl?: string
  /** Swiped row of products. */
  products: Piece[]
  /** Numbered list, one photo each. */
  categories: { name: string; photo: string }[]
  share: { canonicalUrl: string; title: string; text: string }
  social: { label: string; url: string; icon: 'instagram' | 'facebook'; handle?: string }[]
  seo: { title: string; description: string }
}
