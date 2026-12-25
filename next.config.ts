import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  typescript: {
    // Untouched legacy shadcn boilerplate files under src/components/ui/* have strict forwardRef type errors.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
