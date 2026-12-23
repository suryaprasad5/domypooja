'use client'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export interface PickerOption { value: string; label: string; disabled?: boolean }

/**
 * Select that is native everywhere except Android. Android Chrome opens native selects as a
 * near full-screen sheet; this one opens a compact bottom sheet on phones (max ~55% of the
 * screen) and a small dropdown on larger screens, so it looks the same on every device.
 */
export default function PickerSelect({ value, onChange, options, placeholder, ariaLabel, title, style }: {
  value: string; onChange: (v: string) => void; options: PickerOption[]
  placeholder: string; ariaLabel: string; title?: string; style: React.CSSProperties
}) {
  const [open, setOpen] = useState(false)
  const [rect, setRect] = useState<{ left: number; top: number; width: number } | null>(null)
  const [phone, setPhone] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const [android, setAndroid] = useState(false)
  useEffect(() => { setAndroid(/Android/i.test(navigator.userAgent)) }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    const onScroll = () => { if (!phone) setOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, true)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('scroll', onScroll, true) }
  }, [open, phone])

  function toggle() {
    if (open) { setOpen(false); return }
    const isPhone = window.matchMedia('(max-width: 767px)').matches
    setPhone(isPhone)
    const r = btn.current?.getBoundingClientRect()
    if (r) setRect({ left: r.left, top: r.bottom + 6, width: r.width })
    setOpen(true)
  }
  const pick = (o: PickerOption) => { if (o.disabled) return; onChange(o.value); setOpen(false) }
  const shown = options.find(o => o.value === value)

  const list = (
    <div role="listbox" aria-label={ariaLabel}>
      {options.map(o => (
        <button key={o.value} type="button" role="option" aria-selected={o.value === value} aria-disabled={o.disabled}
          onClick={() => pick(o)}
          style={{
            display: 'block', width: '100%', textAlign: 'left', border: 'none', background: o.value === value ? 'var(--ivory-warm)' : 'white',
            padding: '13px 16px', minHeight: 46, fontFamily: 'var(--font-body)', fontSize: '0.95rem',
            color: o.disabled ? 'var(--text-faint, #9CA3AF)' : 'var(--text-dark)', fontWeight: o.value === value ? 700 : 500,
            cursor: o.disabled ? 'not-allowed' : 'pointer', borderBottom: '1px solid var(--border-warm, #F3E8DC)',
          }}>{o.label}</button>
      ))}
    </div>
  )

  // Everyone except Android keeps the browser's own dropdown (iOS shows a compact sheet already).
  if (!android) {
    return (
      <select aria-label={ariaLabel} value={value} onChange={e => onChange(e.target.value)} style={style}>
        <option value="">{placeholder}</option>
        {options.map(o => <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}
      </select>
    )
  }

  return (
    <>
      <button ref={btn} type="button" aria-label={ariaLabel} aria-haspopup="listbox" aria-expanded={open} onClick={toggle}
        style={{ ...style, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, textAlign: 'left' }}>
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 }}>{shown ? shown.label : placeholder}</span>
        <span aria-hidden style={{ fontSize: '0.7rem', opacity: 0.6, flexShrink: 0 }}>▾</span>
      </button>
      {open && createPortal(
        <>
          <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 100000, background: phone ? 'rgba(0,0,0,0.35)' : 'transparent' }} />
          {phone ? (
            <div style={{
              position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 100001, background: 'white', borderRadius: '18px 18px 0 0',
              maxHeight: '55dvh', display: 'flex', flexDirection: 'column', boxShadow: '0 -8px 30px rgba(0,0,0,0.2)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', borderBottom: '1px solid var(--border-warm, #F3E8DC)' }}>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>{title || placeholder}</strong>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close"
                  style={{ border: 'none', background: 'var(--ivory-warm)', borderRadius: 999, width: 32, height: 32, fontSize: '1rem', cursor: 'pointer' }}>✕</button>
              </div>
              <div style={{ overflowY: 'auto', overscrollBehavior: 'contain', paddingBottom: 'env(safe-area-inset-bottom)' }}>{list}</div>
            </div>
          ) : (
            <div style={{
              position: 'fixed', left: rect?.left ?? 0, top: rect?.top ?? 0, width: Math.max(rect?.width ?? 240, 240), zIndex: 100001,
              background: 'white', borderRadius: 12, border: '1px solid var(--border-warm, #F3E8DC)', boxShadow: '0 12px 32px rgba(0,0,0,0.16)',
              maxHeight: 300, overflowY: 'auto', overscrollBehavior: 'contain',
            }}>{list}</div>
          )}
        </>,
        document.body
      )}
    </>
  )
}
