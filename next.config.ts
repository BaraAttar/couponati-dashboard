import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // ⚠️ ALLOWS ALL DOMAINS (Good for dev/dashboard, restrict in production if possible)
      },
      // Or be specific:
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;