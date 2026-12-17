"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { usePolling } from "registry/hooks/use-polling"

export default function UsePollingDemo() {
  const [running, setRunning] = React.useState(false)
  const checks = React.useRef(0)
  const { data } = usePolling(
    async () => {
      checks.current++
      return { count: checks.current, time: new Date().toLocaleTimeString() }
    },
    running ? 2000 : null
  )
  return (
    <div className="w-full max-w-sm space-y-4">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium">Service heartbeat</span>
        <span className="flex items-center gap-2 text-sm">
          <span
            className={
              running
                ? "size-2 rounded-full bg-emerald-500"
                : "size-2 rounded-full bg-muted-foreground"
            }
          />
          {running ? "Running" : "Paused"}
        </span>
      </div>
      <div className="space-y-1 rounded-lg border p-4" aria-live="polite">
        <p className="text-2xl font-semibold tabular-nums">
          {data?.count ?? 0} checks
        </p>
        <p className="text-sm text-muted-foreground">
          {data
            ? "Last check at " + data.time
            : "Simulate a status check every two seconds."}
        </p>
      </div>
      <Button onClick={() => setRunning((current) => !current)}>
        {running ? "Pause polling" : "Start polling"}
      </Button>
    </div>
  )
}
