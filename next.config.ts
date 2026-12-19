import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Pin the project root so a package-lock.json in a parent folder isn't picked up.
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
