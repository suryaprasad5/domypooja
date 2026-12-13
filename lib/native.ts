'use client'
import { Capacitor } from '@capacitor/core'

/** True only inside the Android/iOS Capacitor shell, never in a normal browser. */
export function isNativeApp(): boolean {
  try { return Capacitor.isNativePlatform() } catch { return false }
}
export function nativePlatform(): 'ios' | 'android' | 'web' {
  try { return Capacitor.getPlatform() as 'ios' | 'android' | 'web' } catch { return 'web' }
}

export async function haptic(kind: 'light' | 'success' = 'light') {
  if (!isNativeApp()) return
  try {
    const { Haptics, ImpactStyle, NotificationType } = await import('@capacitor/haptics')
    if (kind === 'success') await Haptics.notification({ type: NotificationType.Success })
    else await Haptics.impact({ style: ImpactStyle.Light })
  } catch { /* ignore */ }
}

/** Native share sheet in the app, Web Share API or clipboard in a browser. */
export async function shareLink(title: string, text: string, url: string): Promise<'shared' | 'copied' | 'failed'> {
  try {
    if (isNativeApp()) {
      const { Share } = await import('@capacitor/share')
      await Share.share({ title, text, url, dialogTitle: title })
      return 'shared'
    }
    if (typeof navigator !== 'undefined' && navigator.share) { await navigator.share({ title, text, url }); return 'shared' }
    await navigator.clipboard.writeText(url)
    return 'copied'
  } catch { return 'failed' }
}
