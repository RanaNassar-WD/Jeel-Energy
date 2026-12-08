import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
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
