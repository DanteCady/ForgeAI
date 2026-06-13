import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Shared UI package uses TSX + shadcn — must be transpiled by Next.js
  transpilePackages: ["@forgeai/ui"],
};

export default nextConfig;
