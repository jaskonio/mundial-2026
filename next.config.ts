import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/',
        destination: '/matches',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
