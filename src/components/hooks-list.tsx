"use client"

import * as React from "react"
import Link from "next/link"
import { env } from "@/env"
import { ArrowUpRight } from "lucide-react"

import { docsConfig } from "@/config/docs"
import { Input } from "@/components/ui/input"
import { CopyButton } from "@/components/copy-button"
import { HookCatalog } from "@/components/hook-catalog"

interface HookCardProps {
  title: string
  description?: string
  label?: string
  href: string
}

export function HookCard({ title, description, label, href }: HookCardProps) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="group flex min-w-0 flex-col gap-1.5 rounded-xl border p-4 transition-colors hover:bg-muted/50"
    >
      <div className="flex items-center gap-2">
        <h3 className="min-w-0 text-sm font-medium wrap-anywhere">{title}</h3>
        {label && (
          <span className="rounded-full bg-muted px-1.5 text-xs text-muted-foreground">
            {label}
          </span>
        )}
        <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
      </div>
      {description && (
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {description}
        </p>
      )}
    </Link>
  )
}

export function HooksList() {
  const docsConfigHooksMap = React.useMemo(() => {
    return new Map(
      docsConfig.sidebarNav
        .flatMap((item) => item.items || [])
        .filter((item) => item.title.startsWith("use"))
        .map((item) => [item.title, item.label])
    )
  }, [])

  const catalog = React.useContext(HookCatalog)
  const hooks = React.useMemo(
    () =>
      catalog.map((doc) => ({
        id: doc._id,
        title: doc.title,
        description: doc.description,
        slug: doc.slugAsParams,
        label: docsConfigHooksMap.get(doc.title),
      })),
    [catalog, docsConfigHooksMap]
  )

  const [query, setQuery] = React.useState("")

  const filteredHooks = React.useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return hooks

    return hooks.filter((hook) => {
      const haystack = `${hook.title} ${hook.description ?? ""} ${
        hook.label ?? ""
      }`.toLowerCase()
      return haystack.includes(normalized)
    })
  }, [hooks, query])

  const isDevelopment = env.NEXT_PUBLIC_NODE_ENV === "development"

  const copyValue = React.useMemo(() => {
    if (!isDevelopment) return ""
    const payload = filteredHooks.map((hook) => ({
      title: hook.title,
      description: hook.description ?? "",
    }))
    return JSON.stringify(payload, null, 2)
  }, [filteredHooks, isDevelopment])

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search hooks..."
          aria-label="Search hooks"
          className="min-w-0 flex-1 rounded-lg shadow-none"
          type="search"
        />
        <p role="status" className="text-sm text-muted-foreground">
          {query.trim()
            ? `${filteredHooks.length} of ${hooks.length}`
            : `${hooks.length} hooks`}
        </p>
        {isDevelopment && (
          <CopyButton
            variant="outline"
            value={copyValue}
            className="size-9 rounded-lg [&>svg]:size-4"
            aria-label="Copy hook titles and descriptions"
            title="Copy hook titles and descriptions"
          />
        )}
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {filteredHooks.map((doc) => (
          <HookCard
            key={doc.id}
            title={doc.title}
            description={doc.description}
            label={doc.label}
            href={`/docs/${doc.slug}`}
          />
        ))}
        {!filteredHooks.length && (
          <div className="col-span-full rounded-2xl border border-dashed border-border/70 bg-background/70 p-8 text-center text-sm text-muted-foreground">
            Nothing found. Try a different keyword.
          </div>
        )}
      </div>
    </div>
  )
}
