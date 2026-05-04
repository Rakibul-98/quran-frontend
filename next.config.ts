import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // SSG
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
