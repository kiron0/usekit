"use client"

import * as React from "react"
import Link from "next/link"
import { env } from "@/env"
import { LayoutGrid, Search, X } from "lucide-react"

import { docsConfig } from "@/config/docs"
import { hookCategories } from "@/config/hook-categories"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CopyButton } from "@/components/copy-button"
import { HookCard } from "@/components/hook-card"
import { HookCatalog } from "@/components/hook-catalog"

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
const categoryNames = [...hookCategories.map(({ name }) => name), "Other"]
const urlChange = "hooks-catalog-url"

function normalize(text: string) {
  return text.toLowerCase().replace(/[-_]+/g, "")
}

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-")
}

function subscribeToUrl(onChange: () => void) {
  window.addEventListener("popstate", onChange)
  window.addEventListener(urlChange, onChange)
  return () => {
    window.removeEventListener("popstate", onChange)
    window.removeEventListener(urlChange, onChange)
  }
}

function updateUrl({ q, category }: { q?: string; category?: string }) {
  const url = new URL(window.location.href)
  if (q !== undefined) {
    if (q) url.searchParams.set("q", q)
    else url.searchParams.delete("q")
  }
  if (category !== undefined) {
    if (category !== all) url.searchParams.set("category", slugify(category))
    else url.searchParams.delete("category")
  }
  if (url.href === window.location.href) return
  window.history.replaceState(window.history.state, "", url)
  window.dispatchEvent(new Event(urlChange))
}

export function HooksList() {
  const catalog = React.useContext(HookCatalog)
  const search = React.useSyncExternalStore(
    subscribeToUrl,
    () => window.location.search,
    () => ""
  )
  const params = new URLSearchParams(search)
  const query = params.get("q") ?? ""
  const category =
    categoryNames.find((name) => slugify(name) === params.get("category")) ??
    all
  const start = React.useRef<HTMLDivElement>(null)
  const input = React.useRef<HTMLInputElement>(null)
  const toolbar = React.useRef<HTMLDivElement>(null)

  const terms = query.trim().toLowerCase().split(/\s+/).map(normalize)
  const matches = catalog.filter(
    ({ title, description, slugAsParams, returns }) => {
      const text = normalize(
        [
          title,
          description,
          returns,
          labels.get(`/docs/${slugAsParams}`),
          categories.get(slugAsParams),
        ].join(" ")
      )
      return terms.every((term) => text.includes(term))
    }
  )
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
    updateUrl({ category: name })
    returnToResults()
  }

  function changeQuery(value: string) {
    updateUrl({ q: value })
    returnToResults()
  }

  function reset() {
    updateUrl({ q: "", category: all })
    returnToResults()
    input.current?.focus()
  }

  function moveFocus(event: React.KeyboardEvent<HTMLDivElement>) {
    const buttons = [
      ...(toolbar.current?.querySelectorAll<HTMLButtonElement>("button") ?? []),
    ]
    const index = buttons.indexOf(event.target as HTMLButtonElement)
    if (index < 0) return
    const next = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: buttons.length - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    buttons[(next + buttons.length) % buttons.length]?.focus()
  }

  return (
    <div ref={start} className="flex scroll-mt-(--header-height) flex-col">
      <div className="sticky top-(--header-height) z-20 -mx-4 flex h-15 items-center gap-2 border-b bg-background px-4 md:mx-0 md:px-0">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            ref={input}
            value={query}
            onChange={(event) => changeQuery(event.target.value)}
            placeholder="Search by name or task"
            aria-label="Search hooks"
            className="h-10 pr-10 pl-9 shadow-none [&::-webkit-search-cancel-button]:hidden"
            type="search"
          />
          {query && (
            <Button
              variant="ghost"
              size="icon-sm"
              className="absolute top-1/2 right-1 -translate-y-1/2"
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
            className="z-auto size-10"
            aria-label="Copy hook titles and descriptions"
            title="Copy hook titles and descriptions"
          />
        )}
      </div>
      <div className="flex flex-col gap-3 pt-4">
        <div
          ref={toolbar}
          role="toolbar"
          aria-label="Hook categories"
          onKeyDown={moveFocus}
          className="-mx-4 no-scrollbar flex gap-1.5 overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_1rem,black_calc(100%-2rem),transparent)] px-4 md:mx-0 md:flex-wrap md:[mask-image:none] md:px-0"
        >
          {options.map(({ name, items }) => (
            <Button
              key={name}
              size="sm"
              variant={category === name ? "default" : "ghost"}
              aria-pressed={category === name}
              tabIndex={category === name ? 0 : -1}
              onClick={() => changeCategory(name)}
              className="h-7 rounded-full px-3 font-normal aria-pressed:font-medium aria-[pressed=false]:text-muted-foreground aria-[pressed=false]:hover:text-foreground"
            >
              {name}
              <span className="text-xs tabular-nums opacity-60">
                {items.length}
              </span>
            </Button>
          ))}
        </div>
        {filtered && (
          <div className="flex items-center justify-between gap-2">
            <p
              role="status"
              className="text-sm text-muted-foreground tabular-nums"
            >
              {results.length} {results.length === 1 ? "hook" : "hooks"}
              {category !== all && <> in {category}</>}
              {query.trim() && <> for &ldquo;{query.trim()}&rdquo;</>}
            </p>
            <Button
              variant="link"
              size="sm"
              className="h-auto px-0 text-muted-foreground"
              onClick={reset}
            >
              Reset
            </Button>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-10 pt-6">
        {recent.length > 0 && (
          <section
            id="recently-added"
            aria-labelledby="recently-added-heading"
            className="flex flex-wrap items-center gap-2"
          >
            <h2
              id="recently-added-heading"
              className="mr-1 text-sm font-medium"
            >
              New
            </h2>
            {recent.map(({ title, slugAsParams }) => (
              <Link
                key={slugAsParams}
                href={`/docs/${slugAsParams}`}
                prefetch={false}
                className="rounded-full border px-2.5 py-0.5 font-mono text-xs transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {title}
              </Link>
            ))}
          </section>
        )}
        {visible.map(({ name, items }) => (
          <section
            key={name}
            id={slugify(name)}
            aria-labelledby={`${slugify(name)}-heading`}
            className="scroll-mt-48"
          >
            <div className="mb-4 flex items-baseline justify-between gap-4 border-b pb-2">
              <h2
                id={`${slugify(name)}-heading`}
                className="text-sm font-semibold tracking-tight"
              >
                {name}
              </h2>
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {items.length}
              </span>
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {items.map(({ title, description, slugAsParams, returns }) => {
                const href = `/docs/${slugAsParams}`
                return (
                  <li key={href} className="min-w-0">
                    <HookCard
                      href={href}
                      title={title}
                      description={description}
                      label={labels.get(href)}
                      returns={returns}
                    />
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
        {!results.length && (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            <h2 className="text-base font-medium">No matching hooks</h2>
            <p className="max-w-sm text-sm text-muted-foreground">
              Nothing for &ldquo;{query.trim()}&rdquo;
              {category !== all && <> in {category}</>}. Try a task word like
              &ldquo;scroll&rdquo;, &ldquo;storage&rdquo; or
              &ldquo;timer&rdquo;.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-2"
              onClick={() => {
                if (matches.length) changeCategory(all)
                else reset()
                input.current?.focus()
              }}
            >
              {matches.length ? "Search all categories" : "Reset filters"}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
