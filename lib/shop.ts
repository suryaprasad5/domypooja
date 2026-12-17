import { sql } from '@/lib/db'

export const SHOP_CATEGORIES = [
  'Pooja Essentials', 'Homa Samagri', 'Pooja Kits', 'Agarbatti', 'Dhoop & Cones', 'Yantras', 'Rudraksha',
  'Bracelets', 'Neck Chains', 'Crystals', 'Diyas & Lamps',
] as const

export const categorySlug = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const placeholderFor = (c: string) => `/shop/ph-${categorySlug(c)}.svg`

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN')

export interface Product {
  id: string
  name: string
  category: string
  description: string
  price: number
  mrp: number | null
  stock: number
  images: string[]
  relatedService: string | null
  featured: boolean
  active: boolean
}

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'new'

const SELECT = `select id, name, category, description, price, mrp, stock, images,
  related_service as "relatedService", featured, active from products`

export async function listProducts(opts: { category?: string; q?: string; sort?: SortKey; includeInactive?: boolean } = {}): Promise<Product[]> {
  const cat = opts.category && opts.category !== 'all' ? opts.category : null
  const q = opts.q?.trim().slice(0, 60) ? `%${opts.q.trim().slice(0, 60)}%` : null
  const all = !!opts.includeInactive
  const sort = opts.sort ?? 'featured'
  const rows = await sql().query(
    `${SELECT}
     where (active or $3::boolean)
       and ($1::text is null or category = $1)
       and ($2::text is null or name ilike $2 or description ilike $2 or category ilike $2)
     order by
       (case when $4 = 'price-asc' then price end) asc nulls last,
       (case when $4 = 'price-desc' then price end) desc nulls last,
       (case when $4 = 'new' then extract(epoch from created_at) end) desc nulls last,
       featured desc, (stock > 0) desc, name asc
     limit 500`,
    [cat, q, all, sort],
  )
  return rows as unknown as Product[]
}

export async function getProduct(id: string, includeInactive = false): Promise<Product | null> {
  const rows = (await sql().query(`${SELECT} where id = $1 and (active or $2::boolean)`, [id, includeInactive])) as unknown as Product[]
  return rows[0] ?? null
}

export interface ShopOrderItemView { productId: string; name: string; unitPrice: number; quantity: number; image: string | null }
export interface ShopOrderView {
  id: string; orderNo: string
  status: 'placed' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'
  paymentStatus: 'pending' | 'paid' | 'refunded'
  fullName: string; phone: string
  addressLine: string; area: string | null; city: string; state: string | null; pincode: string
  notes: string | null; subtotal: number; placedAt: string
  items: ShopOrderItemView[]
}

export const SHOP_STATUSES = ['placed', 'confirmed', 'shipped', 'delivered', 'cancelled'] as const
export const SHOP_STATUS_LABEL: Record<ShopOrderView['status'], string> = {
  placed: 'Awaiting confirmation', confirmed: 'Confirmed', shipped: 'Shipped', delivered: 'Delivered', cancelled: 'Cancelled',
}

const ORDER_SELECT = `
  select o.id, o.order_no as "orderNo", o.status, o.payment_status as "paymentStatus",
         o.full_name as "fullName", o.phone, o.address_line as "addressLine", o.area, o.city, o.state, o.pincode,
         o.notes, o.subtotal,
         to_char(o.created_at at time zone 'Asia/Kolkata', 'DD Mon YYYY, HH12:MI AM') as "placedAt",
         coalesce((select json_agg(json_build_object('productId', i.product_id, 'name', i.name,
                    'unitPrice', i.unit_price, 'quantity', i.quantity, 'image', i.image) order by i.name)
                   from shop_order_items i where i.order_id = o.id), '[]'::json) as items
  from shop_orders o`

export async function getShopOrders(userId: string): Promise<ShopOrderView[]> {
  return (await sql().query(`${ORDER_SELECT} where o.user_id = $1::uuid order by o.created_at desc limit 100`, [userId])) as unknown as ShopOrderView[]
}

export async function getAllShopOrders(month?: string | null): Promise<ShopOrderView[]> {
  return (await sql().query(
    `${ORDER_SELECT}
     where ($1::text is null or to_char(o.created_at at time zone 'Asia/Kolkata', 'YYYY-MM') = $1)
     order by o.created_at desc limit 300`, [month ?? null])) as unknown as ShopOrderView[]
}

export async function getCartProducts(userId: string) {
  return (await sql().query(
    `select c.product_id as "productId", c.quantity, p.name, p.price, p.mrp, p.stock, p.active,
            p.category, coalesce(p.images[1], '') as image
     from cart_items c join products p on p.id = c.product_id
     where c.user_id = $1::uuid and c.item_type = 'product' order by c.created_at`, [userId])) as unknown as CartProduct[]
}

export interface CartProduct {
  productId: string; quantity: number; name: string; price: number; mrp: number | null
  stock: number; active: boolean; category: string; image: string
}

/** Categories that currently have at least one active product, in SHOP_CATEGORIES order. */
export async function activeCategories(): Promise<string[]> {
  const rows = (await sql()`select distinct category from products where active`) as unknown as { category: string }[]
  const have = new Set(rows.map(r => r.category))
  return SHOP_CATEGORIES.filter(c => have.has(c))
}
