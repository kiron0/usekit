"use client"

import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { CopyButton } from "@/components/copy-button"

interface HookCardProps {
  title: string
  description?: string
  label?: string
  returns?: string
  href: string
}

export function HookCard({
  title,
  description,
  label,
  returns,
  href,
}: HookCardProps) {
  const slug = href.split("/").pop()
  return (
    <div className="group relative flex h-full min-w-0 flex-col rounded-xl border bg-card p-4 transition-colors hover:border-foreground/20 hover:bg-muted/50">
      <div className="flex min-w-0 items-center gap-2 pr-8">
        <Link
          href={href}
          prefetch={false}
          className="min-w-0 truncate font-mono text-sm font-medium outline-none after:absolute after:inset-0 after:rounded-xl after:ring-ring/50 focus-visible:after:ring-[3px]"
        >
          {title}
        </Link>
        {label && (
          <Badge variant="secondary" className="shrink-0 px-1.5 font-medium">
            {label}
          </Badge>
        )}
      </div>
      {description && (
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
      {returns && (
        <p
          title={returns}
          className="mt-auto truncate pt-3 font-mono text-xs text-foreground/70"
        >
          <span className="sr-only">Returns </span>
          {returns}
        </p>
      )}
      <CopyButton
        value={`npx uselab@latest add ${slug}`}
        aria-label={`Copy install command for ${title}`}
        title="Copy install command"
        className="absolute top-2.5 right-2.5 z-auto text-muted-foreground transition-opacity hover:text-foreground focus-visible:opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
      />
    </div>
  )
}
