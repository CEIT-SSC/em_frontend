import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@ssc/core", "@ssc/utils"],
  experimental: {
    // Use the TypeScript 5 compiler API when the CLI subprocess output is unavailable.
    useTypeScriptCli: false,
  },
};

export default nextConfig;
