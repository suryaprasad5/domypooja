import type { CapacitorConfig } from '@capacitor/cli'

// The site is server-rendered (DB, auth, API routes), so the native shell loads
// the live site instead of bundling static files. cap-www is only an offline fallback.
const config: CapacitorConfig = {
  appId: 'com.domypooja.app',
  appName: 'DoMyPooja',
  webDir: 'cap-www',
  server: {
    url: 'https://domypooja.vercel.app', // switch to the production domain once live
    cleartext: false,
    allowNavigation: ['domypooja.vercel.app', 'domypooja.com', '*.domypooja.com', 'wa.me', 'api.whatsapp.com'],
  },
  ios: { contentInset: 'automatic', backgroundColor: '#FFFFFF' },
  android: { backgroundColor: '#FFFFFF' },
  plugins: {
    SplashScreen: { launchShowDuration: 1200, backgroundColor: '#FFFFFF' },
    StatusBar: { backgroundColor: '#F97316' },
  },
}
export default config
