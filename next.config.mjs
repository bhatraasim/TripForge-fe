/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/plan',
        destination: `${process.env.EXPRESS_BACKEND_URL || 'http://localhost:3000'}/plan`,
      },
    ];
  },
};

export default nextConfig;
