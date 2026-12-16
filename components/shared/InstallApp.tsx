'use client'
import { useEffect, useState } from 'react'
import { isNativeApp } from '@/lib/native'

type Deferred = { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }
declare global { interface Window { __dmpInstall?: Deferred } }

type Env = { ios: boolean; safari: boolean; chrome: boolean; inApp: boolean; installed: boolean }
function detect(): Env {
  const ua = navigator.userAgent
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const inApp = /FBAN|FBAV|Instagram|WhatsApp|Line\/|Snapchat|Twitter|LinkedInApp|GSA\//.test(ua)
  const safari = ios && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua) && !inApp
  const chrome = ios && /CriOS/.test(ua)
  const installed = window.matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true
  return { ios, safari, chrome, inApp, installed }
}

const ShareIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0A84FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3v12M8 7l4-4 4 4" /><path d="M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg>
)

export default function InstallApp({ variant = 'banner' }: { variant?: 'banner' | 'link' }) {
  const [env, setEnv] = useState<Env | null>(null)
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (isNativeApp()) return
    setEnv(detect())
    setReady(Boolean(window.__dmpInstall))
    const onReady = () => setReady(true)
    const onInstalled = () => { setDone(true); window.__dmpInstall = undefined }
    window.addEventListener('dmp:install-ready', onReady)
    window.addEventListener('appinstalled', onInstalled)
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {})
    return () => { window.removeEventListener('dmp:install-ready', onReady); window.removeEventListener('appinstalled', onInstalled) }
  }, [])

  if (!env || env.installed || done) return null

  async function click() {
    const d = window.__dmpInstall
    if (d) {
      try { await d.prompt(); const c = await d.userChoice; if (c.outcome === 'accepted') setDone(true) } catch { /* ignore */ }
      window.__dmpInstall = undefined; setReady(false)
      return
    }
    setOpen(true) // iPhone and browsers without a one-tap prompt: show the short guide
  }

  const trigger = variant === 'link'
    ? <button onClick={click} style={{ background: 'none', border: 'none', padding: 0, color: 'inherit', font: 'inherit', cursor: 'pointer', textDecoration: 'none' }}>📲 Install App</button>
    : (
      <section style={{ padding: '14px 6%', background: 'var(--ivory)' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', justifyContent: 'space-between', background: 'linear-gradient(135deg,#FFF3E6,#E8F5F2)', border: '1px solid var(--border-warm)', borderRadius: 18, padding: '14px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <img src="/icon-192.png" alt="" width={44} height={44} style={{ borderRadius: 11, flex: '0 0 auto' }} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-dark)' }}>Get the DoMyPooja app</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Book poojas and shop faster, right from your home screen.</div>
            </div>
          </div>
          <button onClick={click} style={{ padding: '11px 22px', borderRadius: 999, border: 'none', background: 'var(--saffron)', color: 'white', fontWeight: 700, fontFamily: 'var(--font-body)', fontSize: '0.92rem', cursor: 'pointer' }}>
            Install app ✦
          </button>
        </div>
      </section>
    )

  return (
    <>
      {trigger}
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Install DoMyPooja" onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 3000, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: 12 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: 20, padding: '22px 20px', width: '100%', maxWidth: 420, marginBottom: env.ios ? 56 : 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <img src="/icon-192.png" alt="" width={44} height={44} style={{ borderRadius: 11 }} />
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-dark)' }}>Install DoMyPooja</div>
            </div>
            {env.ios && env.inApp ? (
              <p style={{ fontSize: '0.92rem', lineHeight: 1.7, color: 'var(--text-body)' }}>This link is open inside another app. Tap <strong>⋯</strong> or the compass icon and choose <strong>Open in Safari</strong>, then tap <em>Install app</em> again.</p>
            ) : env.ios ? (
              <ol style={{ paddingLeft: 22, listStyle: 'decimal', fontSize: '0.94rem', lineHeight: 1.9, color: 'var(--text-body)', margin: 0 }}>
                <li>Tap the <strong>Share</strong> button <span style={{ display: 'inline-block', verticalAlign: 'middle' }}><ShareIcon /></span> {env.safari ? 'at the bottom of Safari' : env.chrome ? 'at the top right of Chrome, in the address bar (or open the ⋯ menu and tap Share)' : 'in your browser (or open its menu and tap Share)'}.</li>
                <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
                <li>Tap <strong>Add</strong>. The app icon appears on your home screen.</li>
              </ol>
            ) : (
              <p style={{ fontSize: '0.92rem', lineHeight: 1.7, color: 'var(--text-body)' }}>Open your browser menu (<strong>⋮</strong>) and tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</p>
            )}
            <button onClick={() => setOpen(false)} style={{ marginTop: 16, width: '100%', padding: '11px', borderRadius: 999, border: 'none', background: 'var(--saffron)', color: 'white', fontWeight: 700, cursor: 'pointer' }}>Got it</button>
          </div>
        </div>
      )}
    </>
  )
}
