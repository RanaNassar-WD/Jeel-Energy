import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "admin.jeel-energy.com",
        pathname: "/storage/uploads/**",
      },
    ],
  },
};

export default nextConfig;
