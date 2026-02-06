/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@cortexair/fullstack-types'],
  experimental: {
    typedRoutes: true,
  },
};

module.exports = nextConfig;
