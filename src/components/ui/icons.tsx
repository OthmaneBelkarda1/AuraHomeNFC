import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

/** Official colours of the social apps, used behind their icons (white glyph). */
export const BRAND_COLORS: Record<string, string> = {
  whatsapp: '#25D366',
  facebook: '#1877F2',
  instagram: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)',
}

export function WhatsAppIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 7.9c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.3.6.8 1.2 1.3 1.6.6.5 1.2.8 1.6 1 .2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.6-.1l1.8.9c.2.1.4.2.4.3.1.2.1.9-.2 1.6-.3.7-1.5 1.3-2.1 1.3-.5 0-1.1.2-3.5-.8-2.9-1.2-4.6-4.1-4.8-4.3-.1-.2-1.1-1.5-1.1-2.9 0-1.4.7-2.1 1-2.4Z"
        fill="currentColor"
      />
    </svg>
  )
}

/** Gmail logo (multicolour M), drawn on a 88 × 66 grid. Shared with the PDF card. */
export const GMAIL_VIEWBOX = '52 42 88 66'
export const GMAIL_PARTS: [string, string][] = [
  ['M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6', '#4285F4'],
  ['M120 108h14c3.32 0 6-2.69 6-6V59l-20 15', '#34A853'],
  ['M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2', '#FBBC04'],
  ['M72 74V48l24 18 24-18v26L96 92', '#EA4335'],
  ['M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2', '#C5221F'],
]
export const isGmail = (email?: string) => Boolean(email && /@(gmail|googlemail)\.com$/i.test(email.trim()))

export function GmailIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={(size * 66) / 88} viewBox={GMAIL_VIEWBOX} aria-hidden {...props}>
      {GMAIL_PARTS.map(([d, fill]) => (
        <path key={fill} d={d} fill={fill} />
      ))}
    </svg>
  )
}

/** Google Maps pin in its colours. */
const MAPS_PARTS: [string, string][] = [
  ['M60.2 2.2C55.8.8 51 0 46.1 0 32 0 19.3 6.4 10.8 16.5l21.8 18.3L60.2 2.2z', '#1A73E8'],
  ['M10.8 16.5C4.1 24.5 0 34.9 0 46.1c0 8.7 1.7 15.7 4.6 22l28-33.3-21.8-18.3z', '#EA4335'],
  ['M46.2 28.5c9.8 0 17.7 7.9 17.7 17.7 0 4.3-1.6 8.3-4.2 11.4 0 0 13.9-16.6 27.5-32.7-5.6-10.8-15.3-19-27-22.7L32.6 34.8c3.3-3.8 8.1-6.3 13.6-6.3', '#4285F4'],
  ['M46.2 63.8c-9.8 0-17.7-7.9-17.7-17.7 0-4.3 1.5-8.3 4.1-11.3l-28 33.3c4.8 10.6 12.8 19.2 21 29.9l34.1-40.5c-3.3 3.9-8.1 6.3-13.5 6.3', '#FBBC04'],
  ['M59.1 109.2c15.4-24.1 33.3-35 33.3-63 0-7.7-1.9-14.9-5.2-21.3L25.6 98c2.6 3.4 5.3 7.3 7.9 11.3 9.4 14.5 6.8 23.1 12.8 23.1s3.4-8.7 12.8-23.2', '#34A853'],
]
export function MapsIcon({ size = 26, ...props }: IconProps) {
  return (
    <svg width={(size * 92.3) / 132.3} height={size} viewBox="0 0 92.3 132.3" aria-hidden {...props}>
      {MAPS_PARTS.map(([d, fill]) => (
        <path key={fill} d={d} fill={fill} />
      ))}
    </svg>
  )
}

/** Contactless / NFC mark: concentric arcs radiating from a point. */
const nfcArc = (r: number) => {
  const a = (52 * Math.PI) / 180
  const x = (4 + r * Math.cos(a)).toFixed(2)
  return `M${x} ${(12 - r * Math.sin(a)).toFixed(2)}A${r} ${r} 0 0 1 ${x} ${(12 + r * Math.sin(a)).toFixed(2)}`
}
export function NfcMark({ size = 22, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <circle cx="4.6" cy="12" r="1.3" fill="currentColor" />
      {[5.5, 10, 14.5].map((r) => (
        <path key={r} d={nfcArc(r)} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      ))}
    </svg>
  )
}

export function SocialIcon({ name, size = 18 }: { name: string; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  switch (name) {
    case 'whatsapp':
      return <WhatsAppIcon size={size + 1} />
    case 'instagram':
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="3.8" />
          <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
        </svg>
      )
    case 'facebook':
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14A22.7 22.7 0 0 0 14.31 3c-2.45 0-4.13 1.5-4.13 4.24V9.6H7.4v3.2h2.78V21z" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <path d="M8 10.5V16M8 7.8v.1M11.5 16v-3.2a2 2 0 0 1 4 0V16M11.5 10.5V16" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
        </svg>
      )
  }
}
