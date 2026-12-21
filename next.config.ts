import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // Two root layouts (English and Chinese) need a global 404 page.
    globalNotFound: true,
  },
  async redirects() {
    return [
      {
        // www -> apex, permanent (301)
        source: "/:path*",
        has: [{ type: "host", value: "www.synthlinkglobal.com" }],
        destination: "https://synthlinkglobal.com/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
