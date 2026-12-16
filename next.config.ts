import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  serverExternalPackages: ["rehype-pretty-code", "shiki"],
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
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
}

export default nextConfig
