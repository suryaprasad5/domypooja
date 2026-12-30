import type { Metadata, Viewport } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import NativeInit from '@/components/shared/NativeInit'
import WhatsAppFab from '@/components/shared/WhatsAppFab'

export const metadata: Metadata = {
  metadataBase: new URL('https://domypooja.com'),
  alternates: { canonical: './' }, // each page points Google to its own domypooja.com address
  title: 'DoMyPooja — Book Verified Purohits and Pandits for Sacred Ceremonies',
  applicationName: 'DoMyPooja',
  appleWebApp: { capable: true, title: 'DoMyPooja', statusBarStyle: 'default' },
  icons: { icon: '/icon-192.png', apple: '/apple-touch-icon.png' },
  description: 'Book verified Purohits and Pandits for Pooja, Homa and rituals in and around Bengaluru. Saamagri arranged if opted. Free Muhurtam for all users.',
}

export const viewport: Viewport = { themeColor: '#F97316' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script dangerouslySetInnerHTML={{ __html: "window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__dmpInstall=e;window.dispatchEvent(new Event('dmp:install-ready'))})" }} />
        <NativeInit />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  )
}
