import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import { sql } from '@/lib/db'
import { cache } from 'react'
import { isUuid } from '@/lib/validate'
import { CLERK_ON } from '@/lib/clerk-mode'

const COOKIE = 'dmp_session'
const MAX_AGE = 60 * 60 * 24 * 7 // 7 days

export interface UserProfile {
  id: string
  fullName: string
  email: string
  phone: string
  addressLine: string | null
  area: string | null
  city: string
  pincode: string | null
  preferredLanguage: string
  gotra: string | null
  nakshatra: string | null
  freeMuhurtamUsed: boolean
}

function secret() {
  const s = process.env.AUTH_SECRET
  if (!s || s.length < 32) throw new Error('AUTH_SECRET must be set to a string of 32+ characters')
  return new TextEncoder().encode(s)
}

export async function createSession(userId: string) {
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret())
  const jar = await cookies()
  jar.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE,
  })
}

export async function destroySession() {
  const jar = await cookies()
  jar.delete(COOKIE)
}

/** Clerk mode: find (or create/link) the local users row for the signed-in Clerk user. */
const clerkLocalUserId = cache(async (): Promise<string | null> => {
  const { auth, currentUser } = await import('@clerk/nextjs/server')
  const { userId } = await auth()
  if (!userId) return null
  const found = (await sql()`select id from users where clerk_user_id = ${userId}`) as unknown as { id: string }[]
  if (found[0]) return found[0].id
  const cu = await currentUser()
  if (!cu) return null
  const primary = cu.emailAddresses.find(e => e.id === cu.primaryEmailAddressId)
  // Only a verified email may be linked to an existing account (stops account takeover, incl. admin).
  if (!primary || primary.verification?.status !== 'verified') return null
  const email = primary.emailAddress.toLowerCase()
  const name = [cu.firstName, cu.lastName].filter(Boolean).join(' ') || email.split('@')[0]
  const linked = (await sql()`
    update users set clerk_user_id = ${userId}, last_login_at = now()
    where lower(email) = ${email} and clerk_user_id is null
    returning id`) as unknown as { id: string }[]
  if (linked[0]) return linked[0].id
  const created = (await sql()`
    insert into users (full_name, email, phone, password_hash, clerk_user_id, last_login_at)
    values (${name}, ${email}, '', '!', ${userId}, now())
    on conflict do nothing
    returning id`) as unknown as { id: string }[]
  if (created[0]) return created[0].id
  const again = (await sql()`select id from users where clerk_user_id = ${userId}`) as unknown as { id: string }[]
  return again[0]?.id ?? null
})

/** Returns the signed-in user's id (Clerk session or built-in cookie). */
export async function getSessionUserId(): Promise<string | null> {
  if (CLERK_ON) return clerkLocalUserId()
  const jar = await cookies()
  const token = jar.get(COOKIE)?.value
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, secret())
    return payload.sub && isUuid(payload.sub) ? payload.sub : null
  } catch {
    return null
  }
}

export async function getCurrentUser(): Promise<UserProfile | null> {
  const id = await getSessionUserId()
  if (!id) return null
  const rows = (await sql()`
    select id, full_name as "fullName", email, phone,
           address_line as "addressLine", area, city, pincode,
           preferred_language as "preferredLanguage", gotra, nakshatra,
           free_muhurtam_used as "freeMuhurtamUsed"
    from users where id = ${id}::uuid`) as unknown as UserProfile[]
  return rows[0] ?? null
}
