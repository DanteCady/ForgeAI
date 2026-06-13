import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Shared UI package uses TSX + shadcn — must be transpiled by Next.js
  transpilePackages: ["@forgeai/ui", "@forgeai/auth", "@forgeai/db"],
};

export default nextConfig;
