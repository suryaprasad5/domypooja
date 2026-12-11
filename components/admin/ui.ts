import type { CSSProperties } from 'react'
export const card: CSSProperties = { background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: 20 }
export const th: CSSProperties = { textAlign: 'left', fontSize: '0.7rem', letterSpacing: '0.8px', textTransform: 'uppercase', color: 'var(--text-faint)', padding: '10px 12px', borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap' }
export const td: CSSProperties = { padding: '12px', borderBottom: '1px solid var(--border)', fontSize: '0.88rem', verticalAlign: 'top' }
export const smallInput: CSSProperties = { padding: '8px 10px', border: '1.5px solid var(--border)', borderRadius: 8, fontFamily: 'var(--font-body)', fontSize: '0.85rem', background: 'white' }
export const btn: CSSProperties = { padding: '9px 18px', borderRadius: 999, border: 'none', background: 'var(--saffron)', color: 'white', fontWeight: 700, fontSize: '0.84rem', cursor: 'pointer', fontFamily: 'var(--font-body)', textDecoration: 'none', display: 'inline-block' }
export const btnGhost: CSSProperties = { ...btn, background: 'white', color: 'var(--saffron-deep)', border: '1.5px solid var(--saffron)' }
