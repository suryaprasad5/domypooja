'use client'
import { useEffect } from 'react'
import { isNativeApp, nativePlatform } from '@/lib/native'

/** Runs only inside the Android/iOS app: status bar, splash, Android back button. Does nothing in a browser. */
export default function NativeInit() {
  useEffect(() => {
    if (!isNativeApp()) return
    document.documentElement.classList.add('native-app', `native-${nativePlatform()}`)
    let remove: (() => void) | undefined
    ;(async () => {
      try {
        const { StatusBar, Style } = await import('@capacitor/status-bar')
        await StatusBar.setStyle({ style: Style.Dark })
        if (nativePlatform() === 'android') await StatusBar.setBackgroundColor({ color: '#F97316' })
      } catch { /* ignore */ }
      try { const { SplashScreen } = await import('@capacitor/splash-screen'); await SplashScreen.hide() } catch { /* ignore */ }
      try {
        const { App } = await import('@capacitor/app')
        const h = await App.addListener('backButton', ({ canGoBack }) => {
          if (canGoBack || window.history.length > 1) window.history.back()
          else App.exitApp()
        })
        remove = () => { h.remove() }
      } catch { /* ignore */ }
    })()
    return () => remove?.()
  }, [])
  return null
}
