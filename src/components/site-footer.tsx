import { siteConfig } from "@/config/site"

export function SiteFooter() {
  return (
    <footer className="mx-auto flex min-h-14 w-full max-w-[2000px] items-center justify-center px-4 py-3 text-center text-xs text-balance text-muted-foreground sm:text-sm xl:min-h-24 xl:px-6">
      <p className="px-1 leading-loose [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-colors [&_a:hover]:text-foreground">
        Built by{" "}
        <a href={siteConfig.links.portfolio} target="_blank" rel="noreferrer">
          {siteConfig.author.name}
        </a>
        . Inspired by{" "}
        <a href="https://ui.shadcn.com/" target="_blank" rel="noreferrer">
          shadcn
        </a>
        . The source code is available on{" "}
        <a href={siteConfig.links.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        .
      </p>
    </footer>
  )
}
