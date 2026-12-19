import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle for Docker / Cloud Run / Node.js hosting.
  output: "standalone",
  poweredByHeader: false,
};

export default nextConfig;
