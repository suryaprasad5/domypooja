import { SITE } from '@/lib/config'
import { prettyDate } from '@/lib/dates'

export interface WaOrder {
  orderNo: string
  fullName: string
  phone: string
  items: { serviceName: string; packageName?: string | null; priceRange?: string | null }[]
  ceremonyDate: string | null
  ceremonyTime?: string | null
  venueAddress: string
  area?: string | null
  pincode?: string | null
  language: string
  saamagri: boolean
  alankara: boolean
  muhurtam: boolean
  notes?: string | null
}

export function buildOrderMessage(o: WaOrder): string {
  const lines: string[] = []
  lines.push('🙏 *New Pooja Booking Request — DoMyPooja*')
  lines.push(`Order No: *${o.orderNo}*`)
  lines.push('')
  lines.push(`Name: ${o.fullName}`)
  lines.push(`Phone: +91 ${o.phone}`)
  lines.push('')
  lines.push('*Poojas:*')
  o.items.forEach((it, i) => {
    const extra = it.packageName ? (/^(Silver|Gold|Diamond|Platinum)/.test(it.packageName) ? `${it.packageName} package` : it.packageName) : ''
    lines.push(`${i + 1}. ${it.serviceName}${extra ? ` (${extra})` : ''}`)
  })
  lines.push('')
  lines.push(`Date: ${o.ceremonyDate ? prettyDate(o.ceremonyDate) : 'Not fixed — need Muhurtam help'}`)
  if (o.ceremonyTime) lines.push(`Time: ${o.ceremonyTime}`)
  lines.push(`Language: ${o.language}`)
  lines.push(
    `Venue: ${[o.venueAddress, o.area, 'Bengaluru', o.pincode].filter(Boolean).join(', ')}`
  )
  lines.push(`Saamagri: ${o.saamagri ? 'Yes' : 'No'}  |  Alankara/Decoration: ${o.alankara ? 'Yes' : 'No'}`)
  if (o.muhurtam) {
    lines.push(`Muhurtam help: Yes (free)`)
  }
  if (o.notes) lines.push(`Notes: ${o.notes}`)
  return lines.join('\n')
}

export function orderWaUrl(o: WaOrder): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(buildOrderMessage(o))}`
}

export interface WaShopOrder {
  orderNo: string; fullName: string; phone: string
  items: { name: string; quantity: number; unitPrice: number }[]
  subtotal: number
  addressLine: string; area: string | null; city: string; state: string | null; pincode: string
  notes: string | null
}

export function shopOrderWaUrl(o: WaShopOrder): string {
  const inr = (n: number) => '₹' + n.toLocaleString('en-IN')
  const lines = [
    `🙏 *New Shop Order — ${o.orderNo}*`,
    '',
    `*Name:* ${o.fullName}`,
    `*Phone:* ${o.phone}`,
    '',
    '*Items:*',
    ...o.items.map(i => `• ${i.name} × ${i.quantity} — ${inr(i.unitPrice * i.quantity)}`),
    '',
    `*Total:* ${inr(o.subtotal)} (shipping to be confirmed)`,
    '',
    '*Deliver to:*',
    [o.addressLine, o.area, o.city, o.state, o.pincode].filter(Boolean).join(', '),
    ...(o.notes ? ['', `*Notes:* ${o.notes}`] : []),
    '',
    'Please confirm availability and share the payment details. Thank you!',
  ]
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
}
