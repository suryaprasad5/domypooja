import { sql } from '@/lib/db'

export type Kind = 'all' | 'services' | 'products'
export interface MonthRow { month: string; serviceBookings: number; productOrders: number; orderValue: number; collected: number }
export interface Totals { bookings: number; orderValue: number; collected: number; pending: number }

/** Monthly bookings and amounts. Cancelled bookings are excluded. Months are in India time. */
export async function monthlyStats(kind: Kind, year: string | null): Promise<{ rows: MonthRow[]; totals: Totals; years: string[] }> {
  const raw = (await sql().query(
    `with s as (
       select to_char(created_at at time zone 'Asia/Kolkata', 'YYYY-MM') m, 'services' k, count(*)::int n,
              coalesce(sum(quoted_amount), 0)::bigint v,
              coalesce(sum(quoted_amount) filter (where payment_status = 'paid'), 0)::bigint c
       from orders where status <> 'cancelled' group by 1
     ), p as (
       select to_char(created_at at time zone 'Asia/Kolkata', 'YYYY-MM') m, 'products' k, count(*)::int n,
              coalesce(sum(subtotal), 0)::bigint v,
              coalesce(sum(subtotal) filter (where payment_status = 'paid'), 0)::bigint c
       from shop_orders where status <> 'cancelled' group by 1
     ) select * from s union all select * from p order by m desc`)) as unknown as { m: string; k: string; n: number; v: string; c: string }[]

  const years = [...new Set(raw.map(r => r.m.slice(0, 4)))].sort().reverse()
  const map = new Map<string, MonthRow>()
  for (const r of raw) {
    if (year && !r.m.startsWith(year)) continue
    if (kind !== 'all' && r.k !== kind) continue
    const row = map.get(r.m) ?? { month: r.m, serviceBookings: 0, productOrders: 0, orderValue: 0, collected: 0 }
    if (r.k === 'services') row.serviceBookings += r.n; else row.productOrders += r.n
    row.orderValue += Number(r.v); row.collected += Number(r.c)
    map.set(r.m, row)
  }
  const rows = [...map.values()].sort((a, b) => b.month.localeCompare(a.month))
  const totals = rows.reduce((t, r) => ({
    bookings: t.bookings + r.serviceBookings + r.productOrders,
    orderValue: t.orderValue + r.orderValue,
    collected: t.collected + r.collected,
    pending: 0,
  }), { bookings: 0, orderValue: 0, collected: 0, pending: 0 })
  totals.pending = totals.orderValue - totals.collected
  return { rows, totals, years }
}

export async function serviceBookingsWithoutQuote(): Promise<number> {
  const r = (await sql()`select count(*)::int n from orders where status <> 'cancelled' and quoted_amount is null`) as unknown as { n: number }[]
  return r[0]?.n ?? 0
}

export async function overview() {
  const r = (await sql()`
    select (select count(*)::int from products) as products,
           (select count(*)::int from products where active and stock <= 5) as low_stock,
           (select count(*)::int from orders where status = 'requested') as new_bookings,
           (select count(*)::int from shop_orders where status = 'placed') as new_orders`) as unknown as
    { products: number; low_stock: number; new_bookings: number; new_orders: number }[]
  return r[0]
}
