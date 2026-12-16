import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  poweredByHeader: false,
  serverExternalPackages: ["rehype-pretty-code", "shiki"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ]
  },
  async rewrites() {
    return [
      { source: "/registry/v1/index.json", destination: "/k/index.json" },
      {
        source: "/registry/v1/hooks/:name.json",
        destination: "/k/hooks/:name.json",
      },
    ]
  },
  async redirects() {
    return [
      {
        source: "/k/:name((?!index\\.json|hooks/).*)",
        destination: "/k/hooks/:name.json",
        permanent: true,
        missing: [
          {
            type: "query",
            key: "_redirected",
            value: undefined,
          },
        ],
      },
    ]
  },
}

export default nextConfig
