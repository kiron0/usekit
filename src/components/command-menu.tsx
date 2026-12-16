"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Circle, File, Moon, Search, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import type { Dialog } from "radix-ui"

import { docsConfig } from "@/config/docs"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"

export function CommandMenu({ ...props }: Dialog.DialogProps) {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const { setTheme } = useTheme()

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
        if (
          (e.target instanceof HTMLElement && e.target.isContentEditable) ||
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement ||
          e.target instanceof HTMLSelectElement
        ) {
          return
        }

        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = React.useCallback((command: () => unknown) => {
    command()
    setOpen(false)
  }, [])

  return (
    <>
      <Button
        variant="outline"
        aria-label="Search documentation"
        className="relative size-8 border-none bg-transparent p-0! shadow-none transition-colors md:h-8 md:w-48 md:justify-start md:rounded-lg md:bg-muted md:px-3! md:hover:bg-muted/50 lg:w-40 xl:w-64 dark:bg-transparent dark:md:bg-card"
        onClick={() => setOpen(true)}
        {...props}
      >
        <Search className="md:hidden" />
        <span className="hidden xl:inline-flex">Search documentation...</span>
        <span className="hidden md:inline-flex xl:hidden">Search...</span>
        <kbd className="absolute right-2 hidden rounded bg-background px-1.5 font-mono text-xs text-muted-foreground md:block">
          ⌘ K
        </kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Links">
            {docsConfig.mainNav
              .filter((navItem) => !navItem.external)
              .map((navItem) => (
                <CommandItem
                  key={navItem.href}
                  value={navItem.title}
                  onSelect={() => {
                    runCommand(() => router.push(navItem.href as string))
                  }}
                >
                  <File />
                  {navItem.title}
                </CommandItem>
              ))}
          </CommandGroup>
          {docsConfig.sidebarNav.map((group) => (
            <CommandGroup key={group.title} heading={group.title}>
              {group.items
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
                .map((navItem) => (
                  <CommandItem
                    key={navItem.href}
                    value={navItem.title}
                    onSelect={() => {
                      runCommand(() => router.push(navItem.href as string))
                    }}
                  >
                    <Circle />
                    {navItem.title}
                    {navItem.label && (
                      <span
                        className={cn(
                          "ml-2 rounded-md bg-primary px-1.5 py-0.5 text-xs leading-none text-primary-foreground no-underline group-hover:no-underline",
                          navItem.label.toLowerCase() === "soon" &&
                            "bg-[#adfa1d] text-[#000000]"
                        )}
                      >
                        {navItem.label}
                      </span>
                    )}
                  </CommandItem>
                ))}
            </CommandGroup>
          ))}
          <CommandSeparator className="mb-1" />
          <CommandGroup heading="Theme">
            <CommandItem onSelect={() => runCommand(() => setTheme("light"))}>
              <Sun />
              Light
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => setTheme("dark"))}>
              <Moon />
              Dark
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
