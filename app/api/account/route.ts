import { NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { getCurrentUser, destroySession } from '@/lib/auth'
import { isAdminEmail } from '@/lib/admin'
import { CLERK_ON } from '@/lib/clerk-mode'

export const dynamic = 'force-dynamic'

/** Account deletion (required by Apple). Personal data is erased; orders stay anonymised for records. */
export async function DELETE(req: Request) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Please log in' }, { status: 401 })
  const b = await req.json().catch(() => null) as { confirm?: unknown } | null
  if (b?.confirm !== 'DELETE') return NextResponse.json({ error: 'Type DELETE to confirm' }, { status: 400 })
  if (isAdminEmail(user.email)) return NextResponse.json({ error: 'The admin account cannot be deleted here. Contact support.' }, { status: 403 })
  const id = user.id
  if (CLERK_ON) {
    const row = (await sql()`select clerk_user_id as cid from users where id = ${id}::uuid`) as unknown as { cid: string | null }[]
    if (row[0]?.cid) {
      const { clerkClient } = await import('@clerk/nextjs/server')
      try { await (await clerkClient()).users.deleteUser(row[0].cid) } catch { return NextResponse.json({ error: 'Could not delete your sign-in account. Please try again.' }, { status: 502 }) }
    }
  }
  await sql().transaction(t => [
    t`delete from cart_items where user_id = ${id}::uuid`,
    t`update users set full_name = 'Deleted user', email = ${'deleted-' + id + '@deleted.invalid'}, phone = '',
        password_hash = '!', clerk_user_id = null, address_line = null, area = null, pincode = null, gotra = null, nakshatra = null
      where id = ${id}::uuid`,
  ])
  try { await sql()`delete from push_tokens where user_id = ${id}::uuid` } catch { /* table may not exist yet */ }
  await destroySession()
  return NextResponse.json({ ok: true })
}
