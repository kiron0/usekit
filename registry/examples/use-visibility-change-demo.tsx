"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { useVisibilityChange } from "registry/hooks/use-visibility-change"

export default function VisibilityTracker() {
  const documentVisible = useVisibilityChange()
  const [tabAwayCount, setTabAwayCount] = React.useState(0)

  React.useEffect(() => {
    function countHidden() {
      if (document.hidden) setTabAwayCount((prev) => prev + 1)
    }
    document.addEventListener("visibilitychange", countHidden)
    return () => document.removeEventListener("visibilitychange", countHidden)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <p className="pb-4 text-2xl font-semibold tabular-nums">{tabAwayCount}</p>
      <p>Number of times tabbed away</p>
      <div className="flex gap-2">
        Document is currently:{" "}
        <Badge variant={documentVisible ? "default" : "destructive"}>
          {documentVisible ? "Visible" : "Hidden"}
        </Badge>
      </div>
      <p className="text-center text-balance text-muted-foreground">
        Change tab to see the count increase
      </p>
    </div>
  )
}
