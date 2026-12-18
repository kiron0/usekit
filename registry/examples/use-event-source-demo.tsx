"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { useEventSource } from "registry/hooks/use-event-source"

export default function UseEventSourceDemo() {
  const [url, setUrl] = React.useState<string | null>(null)
  const [finishedEvent, setFinishedEvent] =
    React.useState<MessageEvent<string> | null>(null)
  const [failed, setFailed] = React.useState(false)
  const { status, latestEvent, error } = useEventSource(url, {
    eventName: "progress",
  })

  React.useEffect(() => {
    return () => {
      if (url !== null) URL.revokeObjectURL(url)
    }
  }, [url])

  if (url !== null) {
    if (latestEvent?.lastEventId === "3") {
      setFinishedEvent(latestEvent)
      setUrl(null)
    } else if (error || status === "unsupported") {
      setFailed(true)
      setUrl(null)
    }
  }

  function startDemo() {
    setFinishedEvent(null)
    setFailed(false)
    const fixture = new Blob(
      [
        "event: progress\nid: 1\ndata: Started the local demo\n\n",
        "event: progress\nid: 2\ndata: Read the sample file\n\n",
        "event: progress\nid: 3\ndata: Done\n\n",
      ],
      { type: "text/event-stream" }
    )
    setUrl(URL.createObjectURL(fixture))
  }

  const displayedEvent = latestEvent ?? finishedEvent

  return (
    <div className="flex w-full max-w-sm min-w-0 flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        The browser reads three events from a local sample, without contacting a
        server.
      </p>
      <div className="flex flex-wrap gap-2">
        <Button onClick={startDemo} disabled={url !== null}>
          Start demo
        </Button>
        <Button
          onClick={() => setUrl(null)}
          disabled={url === null}
          variant="outline"
        >
          Disconnect
        </Button>
      </div>
      <div
        className="space-y-1 rounded-md border p-3 text-sm"
        aria-live="polite"
      >
        <p>
          Connection:{" "}
          {failed ? "unavailable" : finishedEvent ? "complete" : status}
        </p>
        {failed && (
          <p>
            The browser could not open this preview. Try the usage example with
            your own SSE endpoint.
          </p>
        )}
        <p>
          Latest event:{" "}
          {displayedEvent ? (
            <span className="font-mono wrap-anywhere">
              #{displayedEvent.lastEventId} {displayedEvent.data}
            </span>
          ) : (
            "None"
          )}
        </p>
      </div>
    </div>
  )
}
