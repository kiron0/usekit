"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { docsConfig } from "@/config/docs"
import { buttonVariants } from "@/components/ui/button"

export function MainNav() {
  const pathname = usePathname()
  return (
    <nav aria-label="Main" className="hidden items-center lg:flex">
      {docsConfig.mainNav.map(
        ({ href, title }) =>
          href && (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={buttonVariants({
                variant: "ghost",
                size: "sm",
                className: "px-2.5",
              })}
            >
              {title}
            </Link>
          )
      )}
    </nav>
  )
}
