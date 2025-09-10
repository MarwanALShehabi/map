import type { NextConfig } from "next";
import { NextConfig as WebpackNextConfig } from "next/dist/server/config";

const nextConfig: NextConfig & WebpackNextConfig = {
  reactStrictMode: true,

  webpack(config) {
    config.module.rules.push({
      test: /\.(png|jpe?g|gif|svg)$/i,
      type: "asset/resource",
    });
    return config;
  },
};

export default nextConfig;
