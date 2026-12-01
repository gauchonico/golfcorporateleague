import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
        remotePatterns: [
      // TEMPORARY: Unsplash stock photos (see src/lib/content/images.ts). Remove with them.
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
