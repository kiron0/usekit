"use client"

import * as React from "react"
import Link from "next/link"
import { env } from "@/env"
import { LayoutGrid, Search, SearchX, Sparkles, X } from "lucide-react"

import { docsConfig } from "@/config/docs"
import { hookCategories } from "@/config/hook-categories"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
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
  const slug = href.split("/").pop()
  return (
    <div className="group relative flex h-full flex-col gap-1.5 rounded-2xl bg-muted/40 p-4 ring-1 ring-foreground/5 transition-colors hover:bg-muted dark:ring-foreground/10">
      <div className="flex min-w-0 items-center gap-2 pr-8">
        <Link
          href={href}
          prefetch={false}
          className="min-w-0 truncate font-mono text-sm font-medium outline-none after:absolute after:inset-0 after:rounded-2xl after:ring-ring/50 focus-visible:after:ring-[3px]"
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
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
      <CopyButton
        value={`npx uselab@latest add ${slug}`}
        aria-label={`Copy install command for ${title}`}
        title="Copy install command"
        className="absolute top-2.5 right-2.5 rounded-full text-muted-foreground transition-opacity hover:text-foreground focus-visible:opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
      />
    </div>
  )
}

function Panel({
  icon: Icon,
  title,
  count,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & {
  icon: React.ComponentType<{ className?: string }>
  count: number
}) {
  return (
    <section
      className={cn(
        "flex scroll-mt-48 flex-col gap-4 rounded-[min(var(--radius-4xl),24px)] bg-card p-5 text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10",
        className
      )}
      {...props}
    >
      <header className="flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-full bg-muted">
          <Icon className="size-4" />
        </span>
        <h2 className="text-base font-medium tracking-tight">{title}</h2>
        <span className="ml-auto text-xs text-muted-foreground tabular-nums">
          {count} {count === 1 ? "hook" : "hooks"}
        </span>
      </header>
      {children}
    </section>
  )
}

const labels = new Map(
  docsConfig.sidebarNav.flatMap((section) =>
    section.items.map((item) => [item.href, item.label] as const)
  )
)
const categories = new Map<string, string>(
  hookCategories.flatMap(({ name, hooks }) =>
    hooks.map((slug) => [`hooks/use-${slug}`, name] as const)
  )
)
const all = "All hooks"

function normalize(text: string) {
  return text.toLowerCase().replace(/[-_]+/g, "")
}

export function HooksList() {
  const catalog = React.useContext(HookCatalog)
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState(all)
  const start = React.useRef<HTMLDivElement>(null)
  const input = React.useRef<HTMLInputElement>(null)
  const terms = query.trim().toLowerCase().split(/\s+/).map(normalize)
  const matches = catalog.filter(({ title, description, slugAsParams }) => {
    const text = normalize(
      [
        title,
        description,
        labels.get(`/docs/${slugAsParams}`),
        categories.get(slugAsParams),
      ].join(" ")
    )
    return terms.every((term) => text.includes(term))
  })
  const groups = [...hookCategories, { name: "Other", icon: LayoutGrid }]
    .map(({ name, icon }) => ({
      name,
      icon,
      items: matches.filter(
        (doc) => (categories.get(doc.slugAsParams) ?? "Other") === name
      ),
    }))
    .filter((group) => group.items.length || group.name === category)
  const options = [{ name: all, icon: LayoutGrid, items: matches }, ...groups]
  const visible = groups.filter(
    (group) =>
      group.items.length && (category === all || group.name === category)
  )
  const results =
    category === all ? matches : visible.flatMap((group) => group.items)
  const filtered = query !== "" || category !== all
  const recent = filtered
    ? []
    : catalog.filter(({ slugAsParams }) => labels.get(`/docs/${slugAsParams}`))

  function returnToResults() {
    if (start.current && start.current.getBoundingClientRect().top < 0)
      start.current.scrollIntoView({ block: "start", behavior: "instant" })
  }

  function changeCategory(name: string) {
    setCategory(name)
    returnToResults()
  }

  function changeQuery(value: string) {
    setQuery(value)
    returnToResults()
  }

  function reset() {
    setQuery("")
    changeCategory(all)
    input.current?.focus()
  }

  function cards(items: typeof catalog) {
    return (
      <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ title, description, slugAsParams }) => {
          const href = `/docs/${slugAsParams}`
          return (
            <li key={href}>
              <HookCard
                href={href}
                title={title}
                description={description}
                label={labels.get(href)}
              />
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <div
      ref={start}
      className="flex scroll-mt-(--header-height) flex-col gap-6"
    >
      <div className="sticky top-(--header-height) z-10 -mx-4 flex flex-col gap-3 border-b bg-background/95 px-4 pt-2 pb-3 backdrop-blur supports-backdrop-filter:bg-background/80 md:-mx-1 md:px-1">
        <div className="flex items-center gap-2">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              ref={input}
              value={query}
              onChange={(event) => changeQuery(event.target.value)}
              placeholder="Search by name or task"
              aria-label="Search hooks"
              className="h-11 rounded-full pr-12 pl-10 shadow-none [&::-webkit-search-cancel-button]:hidden"
              type="search"
            />
            {query && (
              <Button
                variant="ghost"
                size="icon-sm"
                className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded-full"
                aria-label="Clear search"
                onClick={() => {
                  changeQuery("")
                  input.current?.focus()
                }}
              >
                <X />
              </Button>
            )}
          </div>
          {env.NEXT_PUBLIC_NODE_ENV === "development" && (
            <CopyButton
              variant="outline"
              value={JSON.stringify(
                results.map(({ title, description }) => ({
                  title,
                  description,
                })),
                null,
                2
              )}
              className="size-11 rounded-full"
              aria-label="Copy hook titles and descriptions"
              title="Copy hook titles and descriptions"
            />
          )}
        </div>
        <div
          role="group"
          aria-label="Hook categories"
          className="-mx-4 no-scrollbar flex gap-1.5 overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_1rem,black_calc(100%-2rem),transparent)] px-4 md:-mx-1 md:px-1"
        >
          {options.map(({ name, icon: Icon, items }) => (
            <Button
              key={name}
              size="sm"
              variant={category === name ? "default" : "outline"}
              aria-pressed={category === name}
              onClick={() => changeCategory(name)}
              className="rounded-full shadow-none"
            >
              <Icon />
              {name}
              <span className="text-xs tabular-nums opacity-60">
                {items.length}
              </span>
            </Button>
          ))}
        </div>
        <div className="flex h-7 items-center justify-between gap-2">
          <p
            role="status"
            className="text-sm text-muted-foreground tabular-nums"
          >
            {results.length} {results.length === 1 ? "hook" : "hooks"}
            {category !== all && <> in {category}</>}
            {query.trim() && <> for &ldquo;{query.trim()}&rdquo;</>}
          </p>
          {filtered && (
            <Button
              variant="ghost"
              size="sm"
              className="rounded-full text-muted-foreground"
              onClick={reset}
            >
              Reset
            </Button>
          )}
        </div>
      </div>
      {recent.length > 0 && (
        <Panel
          icon={Sparkles}
          title="Recently added"
          count={recent.length}
          id="recently-added"
        >
          {cards(recent)}
        </Panel>
      )}
      {visible.map(({ name, icon, items }) => (
        <Panel
          key={name}
          icon={icon}
          title={name}
          count={items.length}
          id={name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
        >
          {cards(items)}
        </Panel>
      ))}
      {!results.length && (
        <div className="flex flex-col items-center gap-3 rounded-[min(var(--radius-4xl),24px)] bg-card px-6 py-14 text-center shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10">
          <span className="grid size-11 place-items-center rounded-full bg-muted">
            <SearchX className="size-5 text-muted-foreground" />
          </span>
          <h2 className="text-base font-medium">
            No hooks match
            {query.trim() && <> &ldquo;{query.trim()}&rdquo;</>}
            {category !== all && <> in {category}</>}
          </h2>
          <p className="max-w-sm text-sm text-muted-foreground">
            Try a task word like &ldquo;scroll&rdquo;, &ldquo;storage&rdquo; or
            &ldquo;timer&rdquo;.
          </p>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full"
            onClick={() => {
              if (matches.length) changeCategory(all)
              else reset()
              input.current?.focus()
            }}
          >
            {matches.length ? "Search all categories" : "Clear search"}
          </Button>
        </div>
      )}
    </div>
  )
}
