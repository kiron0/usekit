"use client"

import { Button } from "@/components/ui/button"
import { useScrollIntoView } from "registry/hooks/use-scroll-into-view"

export default function UseScrollIntoViewDemo() {
  const { ref, scroll } = useScrollIntoView<HTMLDivElement>({
    block: "nearest",
  })
  return (
    <div className="w-full max-w-sm space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium">Build log</span>
        <Button size="sm" variant="outline" onClick={() => scroll()}>
          Jump to error
        </Button>
      </div>
      <div
        className="h-44 overflow-auto rounded-lg border p-2 font-mono text-xs"
        tabIndex={0}
        aria-label="Example build log"
      >
        {[
          "Read configuration",
          "Resolve packages",
          "Check types",
          "Compile modules",
          "Bundle scripts",
          "Generate styles",
          "Copy assets",
          "Generate pages",
          "Check links",
        ].map((step, i) => (
          <div className="p-2 text-muted-foreground" key={step}>
            0{i + 1} · {step}
          </div>
        ))}
        <div
          className="rounded bg-destructive/10 p-2 text-destructive"
          ref={ref}
        >
          10 · Missing link to /pricing
        </div>
      </div>
    </div>
  )
}
