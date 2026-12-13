import { NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { getSessionUserId } from '@/lib/auth'

export const dynamic = 'force-dynamic'

/** Saves a device push token for the logged-in user (sending notifications is a later step). */
export async function POST(req: Request) {
  const uid = await getSessionUserId()
  if (!uid) return NextResponse.json({ error: 'Please log in' }, { status: 401 })
  const b = await req.json().catch(() => null) as { token?: unknown; platform?: unknown } | null
  const token = typeof b?.token === 'string' ? b.token.trim() : ''
  const platform = b?.platform === 'ios' || b?.platform === 'android' ? b.platform : null
  if (!token || token.length > 4096 || !platform) return NextResponse.json({ error: 'Invalid token' }, { status: 400 })
  try {
    await sql()`
      insert into push_tokens (token, user_id, platform) values (${token}, ${uid}::uuid, ${platform})
      on conflict (token) do update set user_id = excluded.user_id, platform = excluded.platform, updated_at = now()`
  } catch {
    return NextResponse.json({ error: 'Notifications are not available yet' }, { status: 503 })
  }
  return NextResponse.json({ ok: true })
}
