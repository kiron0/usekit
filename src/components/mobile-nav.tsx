"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import type { NavItem } from "@/types/nav"
import { docsConfig } from "@/config/docs"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

const [sections, ...categories] = docsConfig.sidebarNav
const hookGroups = categories.map(({ title, items }) => ({
  title,
  items: [...items].sort((a, b) => a.title.localeCompare(b.title)),
}))

export function MobileNav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const desktop = window.matchMedia("(min-width: 64rem)")
    function closeOnDesktop() {
      if (desktop.matches) setOpen(false)
    }

    desktop.addEventListener("change", closeOnDesktop)
    return () => desktop.removeEventListener("change", closeOnDesktop)
  }, [open])

  function close() {
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          aria-label="Toggle Menu"
          className="relative h-8 touch-manipulation justify-start gap-2.5 p-0! text-lg leading-none after:absolute after:-inset-2 hover:bg-transparent active:bg-transparent lg:hidden dark:hover:bg-transparent"
        >
          <span aria-hidden="true" className="relative size-4">
            <span
              className={cn(
                "absolute left-0 h-0.5 w-4 bg-foreground transition-[top,rotate] duration-100",
                open ? "top-[0.4rem] -rotate-45" : "top-1"
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-0.5 w-4 bg-foreground transition-[top,rotate] duration-100",
                open ? "top-[0.4rem] rotate-45" : "top-2.5"
              )}
            />
          </span>
          Menu
        </Button>
      </PopoverTrigger>
      <PopoverContent
        aria-label="Mobile menu"
        side="bottom"
        align="start"
        sideOffset={14}
        alignOffset={-16}
        className="no-scrollbar h-(--radix-popper-available-height) w-(--radix-popper-available-width) origin-(--radix-popover-content-transform-origin) overflow-y-auto overscroll-contain rounded-none border-none bg-background/90 p-0 text-foreground shadow-none backdrop-blur duration-100 data-[state=open]:animate-none! lg:hidden"
      >
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-12 p-6"
        >
          <MenuGroup title="Menu" items={docsConfig.mainNav} close={close} />
          <MenuGroup title="Sections" items={sections.items} close={close} />
          <div className="flex flex-col gap-8">
            {hookGroups.map((group) => (
              <MenuGroup key={group.title} {...group} close={close} />
            ))}
          </div>
        </nav>
      </PopoverContent>
    </Popover>
  )
}

function MenuGroup({
  title,
  items,
  close,
}: {
  title: string
  items: NavItem[]
  close: () => void
}) {
  const pathname = usePathname()

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      <div className="flex flex-col gap-3">
        {items.map(({ title, href, label, disabled, external }) => {
          if (!href || disabled) return null
          return (
            <Link
              key={href}
              href={href}
              prefetch={false}
              aria-current={href === pathname ? "page" : undefined}
              onClick={close}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              className="flex items-center gap-2 text-2xl font-medium wrap-anywhere"
            >
              {title}
              {label && (
                <span
                  className="size-2 shrink-0 rounded-full bg-blue-500"
                  title={label}
                >
                  <span className="sr-only">{label}</span>
                </span>
              )}
            </Link>
          )
        })}
      </div>
    </section>
  )
}
