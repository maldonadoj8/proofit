import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  transpilePackages: ['@proofit/ui', '@proofit/utils'],
};

export default nextConfig;
