import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.gametools.network",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;



