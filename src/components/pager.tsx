import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { NavItem, NavItemWithChildren } from "@/types/nav"
import { docsConfig } from "@/config/docs"
import { Doc } from "@/lib/docs"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

interface DocsPagerProps {
  doc: Doc
  variant?: "default" | "secondary"
}

export function DocsPager({ doc, variant = "default" }: DocsPagerProps) {
  const pager = getPagerForDoc(doc)

  if (!pager) {
    return null
  }

  return (
    <div
      className={cn(
        "flex flex-row flex-wrap items-center justify-between md:flex-nowrap",
        variant === "default" ? "mt-6 gap-4" : "shrink-0 gap-2"
      )}
    >
      {pager?.prev?.href && (
        <Link
          href={pager.prev.href}
          aria-label={`Previous page, ${pager.prev.title}`}
          className={buttonVariants({
            size: variant === "default" ? "sm" : "icon-sm",
            variant: "secondary",
            className: variant === "secondary" ? "size-7" : "max-w-full",
          })}
        >
          <ChevronLeft />
          {variant === "default" ? (
            <span className="truncate">{pager.prev.title}</span>
          ) : null}
        </Link>
      )}
      {pager?.next?.href && (
        <Link
          href={pager.next.href}
          aria-label={`Next page, ${pager.next.title}`}
          className={buttonVariants({
            size: variant === "default" ? "sm" : "icon-sm",
            variant: "secondary",
            className: variant === "default" ? "ml-auto max-w-full" : "size-7",
          })}
        >
          {variant === "default" ? (
            <span className="truncate">{pager.next.title}</span>
          ) : null}
          <ChevronRight />
        </Link>
      )}
    </div>
  )
}

export function getPagerForDoc(doc: Doc) {
  const nav = docsConfig.sidebarNav
  const flattenedLinks = [null, ...flatten(nav), null]
  const activeIndex = flattenedLinks.findIndex(
    (link) => doc.slug === link?.href
  )
  const prev = activeIndex !== 0 ? flattenedLinks[activeIndex - 1] : null
  const next =
    activeIndex !== flattenedLinks.length - 1
      ? flattenedLinks[activeIndex + 1]
      : null
  return {
    prev,
    next,
  }
}

export function flatten(links: NavItemWithChildren[]): NavItem[] {
  return links
    .reduce<NavItem[]>((flat, link) => {
      return flat.concat(
        link.items?.length
          ? flatten(
              link.items
                .map((item) => ({ ...item }))
                .sort((a, b) => {
                  const aStartsWithUse = a.title.toLowerCase().startsWith("use")
                  const bStartsWithUse = b.title.toLowerCase().startsWith("use")

                  if (aStartsWithUse && bStartsWithUse) {
                    return a.title.localeCompare(b.title)
                  }

                  if (aStartsWithUse) return -1
                  if (bStartsWithUse) return 1
                  return 0
                })
            )
          : link
      )
    }, [])
    .filter((link) => !link?.disabled)
}
