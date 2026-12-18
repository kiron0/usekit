import * as React from "react"

interface UseEventSourceOptions {
  eventName?: string
  withCredentials?: boolean
}

type EventSourceStatus =
  "idle" | "connecting" | "open" | "closed" | "unsupported"

interface EventSourceSnapshot {
  status: EventSourceStatus
  latestEvent: MessageEvent<string> | null
  error: Event | Error | null
}

function createEventStream(
  url: string | null,
  eventName: string,
  withCredentials: boolean
) {
  const initial: EventSourceSnapshot = {
    status: url === null ? "idle" : "connecting",
    latestEvent: null,
    error: null,
  }
  let snapshot = initial

  function subscribe(notify: () => void) {
    if (url === null) return () => {}

    function update(next: Partial<EventSourceSnapshot>) {
      snapshot = { ...snapshot, ...next }
      notify()
    }

    function reset() {
      snapshot = initial
    }

    if (typeof EventSource === "undefined") {
      update({ status: "unsupported" })
      return reset
    }

    let source: EventSource
    try {
      source = new EventSource(url, { withCredentials })
    } catch (cause) {
      update({
        status: "closed",
        error:
          cause instanceof Error
            ? cause
            : new Error("Could not open the event stream"),
      })
      return reset
    }

    let active = true
    function handleOpen(event: Event) {
      if (active && !(event instanceof MessageEvent)) {
        update({ status: "open", error: null })
      }
    }
    function handleError(event: Event) {
      if (active && !(event instanceof MessageEvent)) {
        update({
          status:
            source.readyState === EventSource.CLOSED ? "closed" : "connecting",
          error: event,
        })
      }
    }
    function handleMessage(event: Event) {
      if (active && event instanceof MessageEvent) {
        update({ latestEvent: event as MessageEvent<string> })
      }
    }

    source.addEventListener("open", handleOpen)
    source.addEventListener("error", handleError)
    source.addEventListener(eventName, handleMessage)

    return () => {
      active = false
      source.removeEventListener("open", handleOpen)
      source.removeEventListener("error", handleError)
      source.removeEventListener(eventName, handleMessage)
      source.close()
      reset()
    }
  }

  return {
    subscribe,
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initial,
  }
}

export function useEventSource(
  url: string | null,
  { eventName = "message", withCredentials = false }: UseEventSourceOptions = {}
): EventSourceSnapshot {
  const stream = React.useMemo(
    () => createEventStream(url, eventName, withCredentials),
    [url, eventName, withCredentials]
  )

  return React.useSyncExternalStore(
    stream.subscribe,
    stream.getSnapshot,
    stream.getServerSnapshot
  )
}
