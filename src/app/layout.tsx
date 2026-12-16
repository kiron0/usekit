import type { Metadata, Viewport } from "next"
import Providers from "@/providers"

import { META_THEME_COLORS, siteConfig } from "@/config/site"
import { fontMono, fontSans } from "@/lib/fonts"
import { cn } from "@/lib/utils"

import "@/styles/globals.css"

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} - ${siteConfig.slogan}`,
    template: `%s - ${siteConfig.name}`,
  },
  metadataBase: new URL(siteConfig.url),
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [
    {
      name: siteConfig.author.name,
      url: siteConfig.links.portfolio,
    },
  ],
  creator: siteConfig.author.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: new URL("/og.png", siteConfig.url),
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [new URL("/og.png", siteConfig.url)],
    creator: siteConfig.links.twitter,
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: META_THEME_COLORS.light,
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={cn(fontSans.variable, fontMono.variable)}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className="min-h-svh overflow-x-hidden bg-background font-sans antialiased"
        suppressHydrationWarning
      >
        {/* Preserve the brightness of saved color presets before next-themes runs. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
              const preset = localStorage.getItem("theme")
              if (preset && !["system", "light", "dark"].includes(preset)) {
                localStorage.setItem("theme", preset.startsWith("dark-") ? "dark" : "light")
              }
            } catch {}`,
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
