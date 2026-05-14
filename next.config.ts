import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp']
  },
  async redirects() {
    return [
      { source: '/services', destination: '/#solutions', permanent: true },
      { source: '/properties', destination: '/#solutions', permanent: true },
      { source: '/projects', destination: '/#process', permanent: true },
      { source: '/about', destination: '/#audience', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true }
    ];
  }
};

export default nextConfig;
