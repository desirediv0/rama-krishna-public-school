/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  redirects: async () => [{ source: '/circulars-notices', destination: '/curriculum', permanent: true }],
}

export default nextConfig
