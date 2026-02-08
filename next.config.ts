import type { NextConfig } from 'next'

const config: NextConfig = {
  // Image configuration
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Allow all for mock data (tighten in production)
      },
    ],
  },
}

export default config
