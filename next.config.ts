import type { NextConfig } from "next";

import bundleAnalyzer from "@next/bundle-analyzer";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/sponsorship-package.pdf",
        destination:
          "https://assets.eurekahacks.ca/sponsorship-package.pdf",
      },
    ];
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

module.exports = withBundleAnalyzer(nextConfig);

