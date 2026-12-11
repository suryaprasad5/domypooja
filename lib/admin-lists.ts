import { sql } from '@/lib/db'

export interface BookingRow {
  id: string; orderNo: string; status: string; paymentStatus: string; quotedAmount: number | null
  ceremonyDate: string | null; ceremonyTime: string | null; venue: string; area: string | null; pincode: string | null
  language: string; saamagri: boolean; alankara: boolean; muhurtam: boolean; notes: string | null
  placedAt: string; fullName: string; phone: string; email: string
  items: { serviceName: string; packageName: string | null }[]
}

export async function listBookings(month: string | null, status: string | null): Promise<BookingRow[]> {
  return (await sql().query(
    `select o.id, o.order_no as "orderNo", o.status, o.payment_status as "paymentStatus", o.quoted_amount as "quotedAmount",
            to_char(o.ceremony_date, 'DD Mon YYYY') as "ceremonyDate", o.ceremony_time as "ceremonyTime",
            o.venue_address as venue, o.area, o.pincode, o.language,
            o.saamagri_opted as saamagri, o.alankara_opted as alankara, o.free_muhurtam_requested as muhurtam, o.notes,
            to_char(o.created_at at time zone 'Asia/Kolkata', 'DD Mon YYYY, HH12:MI AM') as "placedAt",
            u.full_name as "fullName", u.phone, u.email,
            coalesce((select json_agg(json_build_object('serviceName', i.service_name, 'packageName', i.package_name) order by i.service_name)
                      from order_items i where i.order_id = o.id), '[]'::json) as items
     from orders o join users u on u.id = o.user_id
     where ($1::text is null or to_char(o.created_at at time zone 'Asia/Kolkata', 'YYYY-MM') = $1)
       and ($2::text is null or o.status = $2)
     order by o.created_at desc limit 300`, [month, status])) as unknown as BookingRow[]
}

export async function bookingMonths(): Promise<string[]> {
  const r = (await sql()`
    select distinct m from (
      select to_char(created_at at time zone 'Asia/Kolkata', 'YYYY-MM') m from orders
      union select to_char(created_at at time zone 'Asia/Kolkata', 'YYYY-MM') from shop_orders) t order by m desc`) as unknown as { m: string }[]
  return r.map(x => x.m)
}
