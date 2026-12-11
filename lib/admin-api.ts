import { NextResponse } from 'next/server'
import { getAdminUser } from '@/lib/admin'
import { SHOP_CATEGORIES } from '@/lib/shop'
import { SERVICES } from '@/data/services'
import { str } from '@/lib/validate'

export const bad = (error: string, status = 400) => NextResponse.json({ error }, { status })

export async function requireAdmin() {
  const a = await getAdminUser()
  return a
}

export const slugify = (s: string) => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70)

export interface ProductInput {
  name: string; category: string; description: string; price: number; mrp: number | null
  stock: number; images: string[]; relatedService: string | null; featured: boolean; active: boolean
}

const okImage = (u: string) => /^(\/shop\/[\w.-]+|\/api\/shop\/image\/[0-9a-f-]{36}|https:\/\/[^\s]+)$/.test(u)

export function parseProduct(b: Record<string, unknown>): ProductInput | string {
  const name = str(b.name, 120)
  const category = str(b.category, 40)
  if (name.length < 2) return 'Please enter a product name'
  if (!(SHOP_CATEGORIES as readonly string[]).includes(category)) return 'Please choose a category'
  const price = Number(b.price), stock = Number(b.stock)
  const mrp = b.mrp === '' || b.mrp == null ? null : Number(b.mrp)
  if (!Number.isInteger(price) || price < 0 || price > 10_000_000) return 'Price must be a whole number of rupees'
  if (!Number.isInteger(stock) || stock < 0 || stock > 1_000_000) return 'Stock must be a whole number, 0 or more'
  if (mrp !== null && (!Number.isInteger(mrp) || mrp < 0)) return 'MRP must be a whole number of rupees'
  const images = Array.isArray(b.images) ? b.images.filter((x): x is string => typeof x === 'string' && okImage(x)).slice(0, 8) : []
  const rel = str(b.relatedService, 80)
  const relatedService = rel && SERVICES.some(s => s.id === rel) ? rel : null
  return {
    name, category, description: str(b.description, 3000), price, mrp: mrp && mrp > 0 ? mrp : null, stock, images,
    relatedService, featured: b.featured === true, active: b.active !== false,
  }
}
