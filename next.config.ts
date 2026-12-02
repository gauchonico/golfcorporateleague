import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // Admin media library: Neon Object Storage, bucket `media` (see src/lib/storage.ts)
      { protocol: "https", hostname: "**.aws.neon.tech", pathname: "/media/**" },
      // TEMPORARY: Unsplash stock photos (see src/lib/content/images.ts). Remove with them.
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
