import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  outputFileTracingIncludes: {
    '/qa': ['./qa-vault/**/*'],
    '/api/qa/catalog': ['./qa-vault/**/*'],
    '/api/qa/files/[...slug]': ['./qa-vault/**/*'],
  },
  async redirects() {
    return [
      {
        source: '/hoa-hub',
        destination: '/heron-hoa',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '*.fourthwall.com',
      },
      {
        protocol: 'https',
        hostname: 'fourthwall.com',
      },
      {
        protocol: 'https',
        hostname: '*.fourthwall.dev',
      },
      {
        protocol: 'https',
        hostname: 'fourthwall.dev',
      },
      {
        protocol: 'https',
        hostname: 'files.stripe.com',
      },
    ],
  },
};

export default nextConfig;
