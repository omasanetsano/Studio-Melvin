import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: import.meta.dirname },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [480, 750, 1080, 1440, 1920, 2400],
    qualities: [75, 85],
  },
};

export default nextConfig;
