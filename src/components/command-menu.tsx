"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { defaultFilter, useCommandState } from "cmdk"
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  CodeXml,
  CornerDownLeft,
  FileText,
  History,
  House,
  LayoutGrid,
  Moon,
  Package,
  Search,
  SearchX,
  Sun,
  Terminal,
  X,
  type LucideIcon,
} from "lucide-react"
import { useTheme } from "next-themes"

import { docsConfig } from "@/config/docs"
import { hookCategories } from "@/config/hook-categories"
import { Button } from "@/components/ui/button"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { DialogClose } from "@/components/ui/dialog"

const pageIcons: Record<string, LucideIcon> = {
  "/": House,
  "/docs": BookOpen,
  "/docs/installation": Package,
  "/docs/hooks": LayoutGrid,
  "/docs/cli": Terminal,
  "/docs/changelog": History,
  "/docs/development": CodeXml,
}

type Entry = {
  name: string
  icon: LucideIcon
  category?: string
  label?: string
  alias?: string
} & (
  { group: "Pages" | "Hooks"; href: string } | { group: "Theme"; theme: string }
)

const categories = new Map<string, (typeof hookCategories)[number]>(
  hookCategories.flatMap((category) =>
    category.hooks.map((slug) => [`/docs/hooks/use-${slug}`, category] as const)
  )
)

const [gettingStarted, ...hookGroups] = docsConfig.sidebarNav
const pages = new Map<string, Entry>()
for (const { href, title, label, disabled, external } of [
  ...docsConfig.mainNav,
  ...gettingStarted.items,
]) {
  if (!href || disabled || external) continue
  pages.set(href, {
    group: "Pages",
    href,
    name: title,
    icon: pageIcons[href] ?? FileText,
    alias: pages.get(href)?.name,
    label,
  })
}

const hooks: Entry[] = []
for (const { href, title, label, disabled, external } of hookGroups.flatMap(
  (group) => group.items
)) {
  if (!href || disabled || external) continue
  const category = categories.get(href)
  hooks.push({
    group: "Hooks",
    href,
    name: title,
    icon: category?.icon ?? CodeXml,
    category: category?.name,
    label,
  })
}

const entries: Entry[] = [
  ...pages.values(),
  ...hooks.sort((a, b) => a.name.localeCompare(b.name)),
  {
    group: "Theme",
    name: "Light",
    icon: Sun,
    theme: "light",
    alias: "theme mode",
  },
  {
    group: "Theme",
    name: "Dark",
    icon: Moon,
    theme: "dark",
    alias: "theme mode",
  },
]

function normalize(text: string) {
  return text.toLowerCase().replace(/[\s_-]+/g, "")
}

function searchScore(item: Entry, query: string) {
  const name = normalize(item.name)
  if (name === query || name === `use${query}`) return 1
  if (name.includes(query)) return 0.8
  if (
    [item.alias, item.category, item.label].some(
      (word) => word && normalize(word).includes(query)
    )
  )
    return 0.5
  const score = defaultFilter(item.name, query)
  return score >= 0.1 ? score : 0
}

export function CommandMenu() {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const [pending, startTransition] = React.useTransition()
  const { setTheme } = useTheme()

  React.useEffect(() => {
    function down(e: KeyboardEvent) {
      if (
        e.defaultPrevented ||
        e.repeat ||
        e.isComposing ||
        (e.target instanceof HTMLElement &&
          (e.target.isContentEditable ||
            e.target.closest("input, textarea, select, [role=textbox]")))
      )
        return

      if (
        ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) ||
        e.key === "/"
      ) {
        e.preventDefault()
        setOpen((current) => !current)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  function select(item: Entry) {
    if (item.group === "Theme") {
      setTheme(item.theme)
      setOpen(false)
      return
    }
    startTransition(() => {
      router.push(item.href)
      setOpen(false)
    })
  }

  return (
    <CommandDialog
      shouldFilter={false}
      open={open}
      onOpenChange={setOpen}
      label="Search documentation"
      trigger={
        <Button
          variant="ghost"
          aria-label="Search documentation"
          aria-keyshortcuts="Meta+k Control+k /"
          className="size-8 p-0! md:h-8 md:w-48 md:justify-start md:rounded-lg md:bg-muted md:px-2.5! md:text-[13px] md:font-normal md:text-foreground/70 md:hover:bg-muted/75 md:hover:text-foreground lg:w-40 xl:w-64 dark:md:bg-card"
        >
          <Search />
          <span className="hidden xl:inline">Search documentation</span>
          <span className="hidden md:inline xl:hidden">Search</span>
          <kbd className="ml-auto hidden rounded border bg-background px-1.5 font-mono text-xs leading-5 md:block">
            ⌘ K
          </kbd>
        </Button>
      }
    >
      <div className="relative shrink-0">
        <CommandInput
          enterKeyHint="search"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="Search docs and hooks…"
          className="h-14 min-w-0 text-base"
          loading={pending}
          wrapperClassName="gap-1 ps-4 pe-14 [&>svg]:size-5 [&>svg]:text-muted-foreground [&>svg]:opacity-100"
        />
        <DialogClose
          aria-label="Close search"
          className="absolute top-1/2 right-2 flex size-10 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:right-4 sm:h-6 sm:w-auto sm:rounded-md sm:border sm:bg-surface sm:px-1.5 sm:text-xs"
        >
          <X className="size-4 sm:hidden" />
          <span className="hidden sm:inline">Esc</span>
        </DialogClose>
      </div>
      <CommandList className="max-h-[min(32rem,calc(100dvh-6rem))] scroll-fade scroll-py-4 overscroll-contain p-2 sm:max-h-[min(27.5rem,60dvh)] [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group]]:p-0">
        <CommandEmpty>
          <SearchX className="mx-auto mb-3 size-6 text-muted-foreground" />
          <p className="font-medium">No matches found</p>
          <p className="mt-1 text-muted-foreground">
            Try a hook name, category, or page.
          </p>
        </CommandEmpty>
        <Results onSelect={select} />
      </CommandList>
      <SearchFooter />
    </CommandDialog>
  )
}

function Results({ onSelect }: { onSelect: (entry: Entry) => void }) {
  const query = useCommandState((state) => normalize(state.search))
  const matches = query
    ? entries
        .map((item) => ({ item, score: searchScore(item, query) }))
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score)
        .map(({ item }) => item)
    : entries

  const groups = Map.groupBy(matches, (item) => item.group)
  return [...groups].map(([heading, items]) => (
    <CommandGroup key={heading} heading={heading}>
      {items.map((item) => (
        <Result key={item.name} item={item} onSelect={() => onSelect(item)} />
      ))}
    </CommandGroup>
  ))
}

function Result({ item, onSelect }: { item: Entry; onSelect: () => void }) {
  const { name, icon: Icon, category, label } = item
  return (
    <CommandItem
      value={name}
      onSelect={onSelect}
      className="group min-h-11 cursor-pointer gap-3 rounded-lg px-3 text-popover-foreground sm:min-h-10 dark:data-[selected=true]:bg-muted"
    >
      <Icon className="text-muted-foreground group-data-[selected=true]:text-foreground" />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
        <span className="flex items-center gap-2">
          <span
            className={category ? "font-mono wrap-anywhere" : "font-medium"}
          >
            {name}
          </span>
          {label && (
            <span className="rounded-md border px-1.5 py-0.5 text-xs text-muted-foreground">
              {label}
            </span>
          )}
        </span>
        {category && (
          <span className="text-xs text-muted-foreground sm:ml-auto">
            {category}
          </span>
        )}
      </span>
      <CornerDownLeft className="invisible hidden text-muted-foreground group-data-[selected=true]:visible sm:block" />
    </CommandItem>
  )
}

function SearchFooter() {
  const count = useCommandState((state) => state.filtered.count)
  return (
    <div className="hidden shrink-0 items-center gap-4 border-t bg-surface px-4 py-2.5 text-xs text-muted-foreground sm:flex [&_kbd]:inline-flex [&_kbd]:size-5 [&_kbd]:items-center [&_kbd]:justify-center [&_kbd]:rounded [&_kbd]:border [&_kbd]:bg-background [&_svg]:size-3">
      <span className="flex items-center gap-1">
        <kbd>
          <ArrowUp />
        </kbd>
        <kbd>
          <ArrowDown />
        </kbd>
        <span className="ml-1">Navigate</span>
      </span>
      <span className="flex items-center gap-2">
        <kbd>
          <CornerDownLeft />
        </kbd>
        Select
      </span>
      <span className="ml-auto tabular-nums" role="status">
        {count} {count === 1 ? "result" : "results"}
      </span>
    </div>
  )
}
