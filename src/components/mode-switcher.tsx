"use client"

import { useEffect } from "react"
import { useTheme } from "next-themes"

import { useMetaColor } from "@/hooks/use-meta-color"
import { Button } from "@/components/ui/button"

export function ModeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme()
  const { metaColor, setMetaColor } = useMetaColor()
  const nextTheme = resolvedTheme === "dark" ? "light" : "dark"

  useEffect(() => setMetaColor(metaColor), [metaColor, setMetaColor])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        (event.key !== "d" && event.key !== "D") ||
        event.defaultPrevented ||
        event.repeat ||
        event.isComposing ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        (event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            event.target.closest("input, textarea, select, [role=textbox]")))
      )
        return

      event.preventDefault()
      setTheme(nextTheme)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [nextTheme, setTheme])

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Toggle theme"
      aria-keyshortcuts="D"
      title="Toggle theme (D)"
      className="relative touch-manipulation after:absolute after:-inset-x-1 after:-inset-y-2"
      onClick={() => setTheme(nextTheme)}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18M12 9l4.65-4.65M12 14.3l7.37-7.37M12 19.6l8.85-8.85" />
      </svg>
    </Button>
  )
}
