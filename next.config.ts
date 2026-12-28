import type { NextConfig } from "next";
import { apiUrl } from "./lib/url";

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return [{ source: "/api/:path*", destination: apiUrl("/api/:path*") }];
  },
};

export default nextConfig;
