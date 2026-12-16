"use client"

import { ChevronUp } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useWindowScroll } from "registry/hooks/use-window-scroll"

export function ScrollToTop() {
  const [{ y }, scrollTo] = useWindowScroll()

  const scrollToTop = () => {
    scrollTo({ top: 0, behavior: "auto" })
  }

  if (!y) return null

  if (y < 300) return null

  return (
    <div className="fixed right-5 bottom-5 z-[49]">
      <Button
        variant="secondary"
        size="icon"
        className="rounded-xl"
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <ChevronUp className="size-4" />
      </Button>
    </div>
  )
}
