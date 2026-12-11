import type { CSSProperties } from 'react'
import { TITLES, SERVICE_SA, CATEGORY_SA } from '@/data/sanskrit'

type Tone = 'light' | 'dark' | 'white'
const COLOR: Record<Tone, string> = { light: 'var(--saffron-deep)', dark: '#FDE68A', white: '#FFFFFF' }
const base: CSSProperties = { fontFamily: 'var(--font-devan)', textAlign: 'inherit', letterSpacing: 0, textTransform: 'none', lineHeight: 1.4 }

const key = (t: string) => t.replace(/&apos;/g, "'").replace(/&amp;/g, '&')

/** Sanskrit line shown under a heading. */
export function Sa({ t, tone = 'light', size = 'md', mb = 4, bold = false }: { t: string; tone?: Tone; size?: 'sm' | 'md' | 'lg'; mb?: number; bold?: boolean }) {
  const text = TITLES[key(t)]
  if (!text) return null
  const fs = size === 'lg' ? 'clamp(1.2rem,2.3vw,1.55rem)' : size === 'md' ? 'clamp(1rem,1.8vw,1.2rem)' : '0.9rem'
  return <div lang="sa" style={{ ...base, ...(bold ? { fontFamily: 'var(--font-devan-bold)', fontWeight: 700 } : {}), color: COLOR[tone], fontSize: fs, marginTop: 6, marginBottom: mb }}>{text}</div>
}

/** Inline Sanskrit next to a small eyebrow label (inherits colour, no letter-spacing). */
export function SaInline({ t }: { t: string }) {
  const text = TITLES[key(t)]
  if (!text) return null
  return <span lang="sa" style={{ ...base, fontWeight: 600, fontSize: '1.12em', margin: '0 4px' }}>· {text}</span>
}

/** Sanskrit name of a pooja/service tile, by service id. */
export function SaName({ id, size = 'sm', tone = 'light', mb = 6, align }: { id: string; size?: 'xs' | 'sm' | 'lg'; tone?: Tone; mb?: number; align?: 'left' | 'center' }) {
  const text = SERVICE_SA[id]
  if (!text) return null
  const fs = size === 'lg' ? 'clamp(1.15rem,2.2vw,1.45rem)' : size === 'sm' ? '0.92rem' : '0.82rem'
  return <div lang="sa" style={{ ...base, color: COLOR[tone], fontSize: fs, marginTop: 2, marginBottom: mb, textAlign: align ?? 'inherit' }}>{text}</div>
}

/** Sanskrit name of a services-page category. */
export function SaCategory({ id }: { id: string }) {
  const text = CATEGORY_SA[id]
  if (!text) return null
  return <div lang="sa" style={{ ...base, color: 'var(--saffron-deep)', fontSize: '0.95rem', marginTop: 1 }}>{text}</div>
}
