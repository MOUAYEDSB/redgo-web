import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* Tailwind v4 + Turbopack integration */
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  images: {
    unoptimized: false,
  },
}

export default nextConfig
