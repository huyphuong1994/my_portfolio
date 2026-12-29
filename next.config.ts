import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Dự án có hai root layout nên cần trang 404 toàn cục (app/global-not-found.tsx).
    globalNotFound: true,
  },
  // My Wedding đổi tên thành Wedifly, giữ link cũ đã được lập chỉ mục.
  async redirects() {
    return [
      { source: "/du-an/my-wedding", destination: "/du-an/wedifly", permanent: true },
      { source: "/en/projects/my-wedding", destination: "/en/projects/wedifly", permanent: true },
    ];
  },
};

export default nextConfig;
