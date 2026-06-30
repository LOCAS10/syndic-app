import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel handles the build output natively, so we don't need "standalone".
  // If you want to self-host (Docker, VPS, etc.), set output: "standalone".
  // output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;
