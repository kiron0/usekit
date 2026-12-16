"use client"

import { useLayoutEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import type { DocsConfig } from "@/config/docs"
import { cn } from "@/lib/utils"

const scrollKey = "docs-sidebar-scroll"

function restorePosition(nav: HTMLElement, pathname: string) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(scrollKey) ?? "null")
    if (saved?.pathname === pathname && Number.isFinite(saved.scrollTop)) {
      nav.scrollTop = saved.scrollTop
      return
    }
  } catch {
    // Storage can be unavailable in private browsing.
  }

  const active = nav.querySelector('[aria-current="page"]')
  if (!active) return

  const viewport = nav.getBoundingClientRect()
  const link = active.getBoundingClientRect()
  if (link.top < viewport.top || link.bottom > viewport.bottom) {
    nav.scrollTop +=
      link.top - viewport.top - (viewport.height - link.height) / 2
  }
}

export function DocsNav({ config }: { config: DocsConfig }) {
  const pathname = usePathname()
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const nav = ref.current
    if (!nav) return

    // The shared layout keeps its scroll position between docs pages.
    // Save only when leaving instead of writing to storage on every scroll.
    function savePosition() {
      if (!nav?.clientHeight) return
      try {
        sessionStorage.setItem(
          scrollKey,
          JSON.stringify({ pathname, scrollTop: nav.scrollTop })
        )
      } catch {
        // Navigation still works when storage is blocked.
      }
    }

    if (nav.clientHeight) restorePosition(nav, pathname)
    window.addEventListener("pagehide", savePosition)
    return () => {
      savePosition()
      window.removeEventListener("pagehide", savePosition)
    }
  }, [pathname])

  return (
    <nav
      ref={ref}
      aria-label="Documentation"
      className="no-scrollbar flex min-h-0 w-56 flex-1 scroll-fade flex-col gap-2 overflow-x-hidden overflow-y-auto pl-2.5"
    >
      {config.sidebarNav.map(({ title, items }, index) => (
        <section key={title} className="shrink-0 p-2 first:pt-12">
          <h2 className="flex h-8 items-center px-2 text-xs font-medium text-muted-foreground">
            {title}
          </h2>
          <ul
            className={cn("flex flex-col", index === 0 ? "gap-1" : "gap-0.5")}
          >
            {(index === 0
              ? items
              : [...items].sort((a, b) => a.title.localeCompare(b.title))
            ).map((item) => (
              <li key={item.href ?? item.title} className="relative">
                {item.href && !item.disabled ? (
                  <Link
                    href={item.href}
                    prefetch={false}
                    aria-current={pathname === item.href ? "page" : undefined}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    className="flex min-h-[30px] w-fit max-w-full items-center gap-2 rounded-md border border-transparent px-2 text-[0.8rem] font-medium wrap-anywhere transition-colors after:absolute after:inset-0 hover:bg-accent focus-visible:ring-2 aria-[current=page]:border-accent aria-[current=page]:bg-accent"
                  >
                    {item.title}
                    {item.label && (
                      <span
                        title={item.label}
                        className="size-2 shrink-0 rounded-full bg-blue-500"
                      >
                        <span className="sr-only">{item.label}</span>
                      </span>
                    )}
                  </Link>
                ) : (
                  <span className="block px-2 py-1 text-sm text-muted-foreground">
                    {item.title} {item.label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  )
}
