import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  basePath: '/homepage-new',
  output: 'export',
  devIndicators: false,
  agentRules: false,
  turbopack: { root: __dirname },
};

export default nextConfig;
