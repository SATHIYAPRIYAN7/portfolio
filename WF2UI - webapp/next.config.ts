import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  images: {
    domains: [
      'firebasestorage.googleapis.com',
      'omnzsevzmonqckihsplz.supabase.co' 
    ]
  }
};

export default nextConfig;
