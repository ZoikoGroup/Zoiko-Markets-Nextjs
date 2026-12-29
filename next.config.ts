import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Static export cannot use Next's image optimizer; images are served as they are.
    // (The SVGs under /public still work, so dangerouslyAllowSVG is not needed.)
    unoptimized: true,
  },
  experimental: {
    // Prevent Turbopack persistent cache compaction/restore panics on Windows/OneDrive.
    turbopackFileSystemCacheForDev: false,
  },
};

export default nextConfig;
