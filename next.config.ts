/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
    allowedDevOrigins: ['http://192.168.2.151:3000'],
  },
}

module.exports = nextConfig
