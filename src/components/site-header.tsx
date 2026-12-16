import Link from "next/link"
import { Plus } from "lucide-react"

import { siteConfig } from "@/config/site"
import { buttonVariants } from "@/components/ui/button"
import { CommandMenu } from "@/components/command-menu"
import { Icons } from "@/components/icons"
import { MainNav } from "@/components/main-nav"
import { MobileNav } from "@/components/mobile-nav"
import { ModeSwitcher } from "@/components/mode-switcher"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background">
      <div className="mx-auto flex h-(--header-height) max-w-[2000px] items-center px-4 min-[360px]:px-6">
        <MainNav />
        <MobileNav />
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <CommandMenu />
          <span className="ml-2 hidden h-4 w-px bg-border lg:block" />
          <Link
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className={buttonVariants({ variant: "ghost", size: "icon-sm" })}
          >
            <Icons.gitHub className="size-4" />
          </Link>
          <span className="h-4 w-px bg-border" />
          <ModeSwitcher />
          <span className="h-4 w-px bg-border" />
          <Link
            href="/docs/installation"
            className={buttonVariants({
              size: "sm",
              className:
                "h-[31px] gap-1 rounded-lg border border-transparent bg-clip-padding px-2.5 text-[0.8rem] hover:bg-primary/80 active:translate-y-px",
            })}
          >
            <Plus aria-hidden="true" className="size-3.5" />
            Install
          </Link>
        </div>
      </div>
    </header>
  )
}
