import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Dự án có hai root layout nên cần trang 404 toàn cục (app/global-not-found.tsx).
    globalNotFound: true,
  },
};

export default nextConfig;
