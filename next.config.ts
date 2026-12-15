import type { NextConfig } from "next";

import bundleAnalyzer from "@next/bundle-analyzer";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/sponsorship-package.pdf",
        destination:
          "https://eurekahacks-sponsorship-package.eurekahacks.workers.dev/sponsorship-package-2027-c4c023dfb7d5.pdf",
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

