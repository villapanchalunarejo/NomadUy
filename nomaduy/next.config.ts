import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {source:'/asados',destination:'https://asados-random-de-juan.bountifulleopard2.chatgpt.site',permanent:false},
      {source:'/:locale(es|en|pt|de|zh|ru|uk|sr)/asados',destination:'https://asados-random-de-juan.bountifulleopard2.chatgpt.site',permanent:false},
    ]
  },
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
}

export default withNextIntl(nextConfig)
