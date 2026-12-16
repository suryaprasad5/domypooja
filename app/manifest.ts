import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'DoMyPooja — Book Pandits & Pooja Bhandar',
    short_name: 'DoMyPooja',
    description: 'Book verified Purohits/Pandits in Bengaluru and shop pooja items.',
    id: '/',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#FFFFFF',
    theme_color: '#F97316',
    categories: ['lifestyle', 'shopping'],
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Pooja Services', url: '/puja-services' },
      { name: 'Pooja Bhandar', url: '/shop' },
      { name: 'Cart', url: '/cart' },
    ],
  }
}
