"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { SidebarNavItem } from "@/types/nav"
import { type DocsConfig } from "@/config/docs"
import { cn } from "@/lib/utils"

export function DocsNav({ config }: { config: DocsConfig }) {
  const pathname = usePathname()

  const items = config.sidebarNav

  return items.length ? (
    <div className="flex flex-col gap-6">
      {items.map((item, index) => (
        <div key={index} className="flex flex-col gap-1">
          <h4 className="flex h-8 items-center px-2 text-xs font-medium text-muted-foreground">
            {item.title}
          </h4>
          {item?.items?.length && (
            <DocsNavItems items={item?.items} pathname={pathname} />
          )}
        </div>
      ))}
    </div>
  ) : null
}

function DocsNavItems({
  items,
  pathname,
}: {
  items: SidebarNavItem[]
  pathname: string | null
}) {
  return items?.length ? (
    <div className="flex flex-col items-start gap-1 text-sm">
      {items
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
        .map((item, index) =>
          item.href && !item.disabled ? (
            <Link
              key={index}
              href={item.href}
              prefetch={false}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "group flex min-h-7 max-w-full items-center rounded-md px-2 py-1 wrap-anywhere transition-colors hover:bg-muted",
                item.disabled && "cursor-not-allowed opacity-60",
                pathname === item.href && "bg-muted font-medium"
              )}
              target={item.external ? "_blank" : ""}
              rel={item.external ? "noreferrer" : ""}
            >
              {item.title}
              {item.label && (
                <span
                  className={cn(
                    "ml-2 rounded-md bg-primary px-1.5 py-0.5 text-xs leading-none text-primary-foreground no-underline group-hover:no-underline",
                    item.label.toLowerCase() === "soon" &&
                      "bg-[#adfa1d] text-[#000000]"
                  )}
                >
                  {item.label}
                </span>
              )}
            </Link>
          ) : (
            <span
              key={index}
              className={cn(
                "flex w-full cursor-not-allowed items-center rounded-md p-2 text-muted-foreground hover:underline",
                item.disabled && "cursor-not-allowed opacity-60"
              )}
            >
              {item.title}
              {item.label && (
                <span className="ml-2 rounded-md bg-muted px-1.5 py-0.5 text-xs leading-none text-muted-foreground no-underline group-hover:no-underline">
                  {item.label}
                </span>
              )}
            </span>
          )
        )}
    </div>
  ) : null
}
