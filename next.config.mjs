/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  headers: async () => [{ source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }],
  redirects: async () => [{ source: '/circulars-notices', destination: '/curriculum', permanent: true }],
}

export default nextConfig
