import Link from "next/link"

import { siteConfig } from "@/config/site"

export function SiteFooter() {
  return (
    <footer className="mx-auto flex min-h-14 w-full max-w-[2000px] items-center px-6 py-4 text-sm text-balance text-muted-foreground xl:min-h-24">
      <p className="[&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-colors [&_a:hover]:text-foreground">
        Built by{" "}
        <Link href={siteConfig.links.portfolio}>{siteConfig.author.name}</Link>.{" "}
        The source code is available on{" "}
        <Link href={siteConfig.links.github}>GitHub</Link>.
      </p>
    </footer>
  )
}
