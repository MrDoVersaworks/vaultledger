/** @type {import('next').NextConfig} */
const configuredApiOrigin = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '') ||
  (process.env.NODE_ENV !== 'production' ? 'http://localhost:5002' : undefined);

if (process.env.NODE_ENV === 'production' && !configuredApiOrigin) {
  throw new Error('NEXT_PUBLIC_API_URL must be configured for production builds.');
}

const nextConfig = {
  async rewrites() {
    if (!configuredApiOrigin) return [];
    return [{
      source: '/api/:path*',
      destination: `${configuredApiOrigin}/api/:path*`,
    }];
  },
};

export default nextConfig;
