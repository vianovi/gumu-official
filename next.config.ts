import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false, // Security: Sembunyikan header "X-Powered-By: Next.js"
  images: {
    formats: ["image/avif", "image/webp"], // Performance: Format gambar modern
  },
};

export default nextConfig;