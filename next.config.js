/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  images: {
    domains: ['localhost'],
  },
  env: {
    PORTAL_LINK: process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}/portal`
      : process.env.NEXT_PUBLIC_PORTAL_DOMAIN 
        ? `https://${process.env.NEXT_PUBLIC_PORTAL_DOMAIN}`
        : 'http://localhost:3000/portal',
  },
}

module.exports = nextConfig
