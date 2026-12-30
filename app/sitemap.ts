import type { MetadataRoute } from 'next'
import { SERVICES } from '@/data/services'
import { POSTS } from '@/data/blog'
import { listProducts } from '@/lib/shop'

// Read live so new shop products appear without a redeploy.
export const dynamic = 'force-dynamic'

const BASE = 'https://domypooja.com'
const PAGES = ['', '/puja-services', '/shop', '/free-tools', '/epuja', '/festivals', '/blog', '/about', '/contact',
  '/puja/office-subscription', '/shipping-policy', '/cancellation-refund', '/privacy-policy', '/terms']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let products: string[] = []
  try { products = (await listProducts()).map(p => `/shop/${p.id}`) } catch { /* shop unavailable: list the rest */ }
  const paths = [...PAGES, ...SERVICES.map(s => `/puja/${s.id}`), ...POSTS.map(p => `/blog/${p.slug}`), ...products]
  return [...new Set(paths)].map(p => ({ url: BASE + p }))
}
