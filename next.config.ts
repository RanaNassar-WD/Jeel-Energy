import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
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
