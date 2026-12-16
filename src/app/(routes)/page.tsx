import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { docsConfig } from "@/config/docs"
import { siteConfig } from "@/config/site"
import { buttonVariants } from "@/components/ui/button"
import { HookShowcase } from "@/components/hook-showcase"

export const metadata: Metadata = {
  title: siteConfig.slogan,
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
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
    creator: siteConfig.links.twitter,
    images: [new URL("/og.png", siteConfig.url)],
  },
}

const actionClass =
  "gap-1.5 rounded-4xl border border-transparent bg-clip-padding px-3 py-0 shadow-none select-none focus-visible:ring-ring/30 active:translate-y-px"

const hookSlugs = docsConfig.sidebarNav.flatMap((section) =>
  section.items.flatMap(({ href, disabled }) =>
    !disabled && href?.startsWith("/docs/hooks/")
      ? [href.slice("/docs/hooks/".length)]
      : []
  )
)

export default function Home() {
  return (
    <>
      <section className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-6 py-8 text-center md:pt-16 lg:pt-20 lg:pb-12 xl:gap-4">
        <Link
          href="/docs/changelog"
          className="inline-flex items-center gap-1 rounded-full border border-transparent bg-muted px-2 py-0.5 text-xs font-medium text-secondary-foreground transition-colors hover:bg-secondary/90 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          New in useKit <ArrowRight className="size-3" />
        </Link>
        <h1 className="max-w-4xl text-3xl font-semibold tracking-tight text-balance text-primary lg:leading-[1.1] xl:text-5xl xl:tracking-tighter">
          React hooks you can make your own
        </h1>
        <p className="max-w-4xl text-base text-balance text-foreground sm:text-lg">
          Explore {hookSlugs.length} reusable React hooks for state, forms, and
          browser APIs. Try a live example, then copy the TypeScript source or
          install it with the uselab CLI.
        </p>
        <div className="flex w-full items-center justify-center gap-2 pt-2">
          <Link
            href="/docs/installation"
            className={buttonVariants({
              className: `${actionClass} h-[35px] hover:bg-primary/80`,
            })}
          >
            Get Started
          </Link>
          <Link
            href="/docs/hooks"
            className={buttonVariants({
              variant: "secondary",
              className: `${actionClass} hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]`,
            })}
          >
            View Hooks
          </Link>
        </div>
      </section>
      <HookShowcase hooks={hookSlugs} />
    </>
  )
}
