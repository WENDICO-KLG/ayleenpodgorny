import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  // Netlify build context (production, deploy-preview, branch-deploy, dev), inlined at build time for proxy.ts.
  env: { DEPLOY_CONTEXT: process.env.CONTEXT ?? "" },
};

export default nextConfig;
