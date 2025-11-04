import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https', // Or 'http' if applicable, but HTTPS is recommended
        hostname: 'etvkfiddtznuvehkconi.supabase.co',
        // Optional: specify port if needed, e.g., port: '3001',
        // Optional: specify pathname if needed, e.g., pathname: '/images/**',
      },
    ],
  },
  experimental: {
    serverActions: {
        bodySizeLimit: '10mb',
    },
  }
};

export default nextConfig;
