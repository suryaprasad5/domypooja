'use client'
import { useEffect, useState } from 'react'
import { isNativeApp, nativePlatform } from '@/lib/native'

/** Shown only in the mobile app. Asks for permission when the user taps, then saves the device token. */
export default function PushToggle() {
  const [native, setNative] = useState(false)
  const [state, setState] = useState<'idle' | 'busy' | 'on' | 'denied' | 'error'>('idle')
  useEffect(() => { setNative(isNativeApp()) }, [])
  if (!native) return null

  async function enable() {
    setState('busy')
    try {
      const { PushNotifications } = await import('@capacitor/push-notifications')
      const perm = await PushNotifications.requestPermissions()
      if (perm.receive !== 'granted') { setState('denied'); return }
      await PushNotifications.removeAllListeners()
      await PushNotifications.addListener('registration', async t => {
        const r = await fetch('/api/push/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: t.value, platform: nativePlatform() }) })
        setState(r.ok ? 'on' : 'error')
      })
      await PushNotifications.addListener('registrationError', () => setState('error'))
      await PushNotifications.register()
    } catch { setState('error') }
  }

  return (
    <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '14px 18px', marginBottom: 18, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between' }}>
      <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>🔔 Get updates when your booking or order status changes.</div>
      <button onClick={enable} disabled={state === 'busy' || state === 'on'} style={{ padding: '8px 18px', borderRadius: 999, border: 'none', background: state === 'on' ? '#DCFCE7' : 'var(--saffron)', color: state === 'on' ? '#166534' : 'white', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', fontFamily: 'var(--font-body)' }}>
        {state === 'on' ? '✓ Notifications on' : state === 'busy' ? 'Please wait…' : 'Enable notifications'}
      </button>
      {state === 'denied' && <div style={{ width: '100%', fontSize: '0.78rem', color: '#B91C1C' }}>Notifications are blocked. Turn them on in your phone Settings.</div>}
      {state === 'error' && <div style={{ width: '100%', fontSize: '0.78rem', color: '#B91C1C' }}>Could not enable notifications right now. Try again later.</div>}
    </div>
  )
}
