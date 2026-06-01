/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    unoptimized: true, // we might not have sharp installed in docker, for simplicity keep unoptimized
  }
};

export default nextConfig;
