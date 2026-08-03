import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Local/real photography only — tighten remotePatterns when asset hosts are known
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
