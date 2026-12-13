import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Set BUILD_STANDALONE=1 (the Dockerfile does) for a self-contained server build for Google Cloud Run.
  ...(process.env.BUILD_STANDALONE ? { output: 'standalone' as const } : {}),
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
}

export default nextConfig
