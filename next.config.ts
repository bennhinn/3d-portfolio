import type { NextConfig } from "next";

const forever = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }];

const config: NextConfig = {
  reactStrictMode: false, // the frame loop owns the page; mounting it twice in development would start it twice
  poweredByHeader: false,
  async headers() {
    return [
      ...["/films/:path*", "/sounds/:path*", "/posters/:path*", "/hero/:path*", "/about/:path*", "/work/:path*"].map(
        (source) => ({ source, headers: forever }),
      ),
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default config;
