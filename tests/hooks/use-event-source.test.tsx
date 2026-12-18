import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
} from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import UseEventSourceDemo from "../../registry/examples/use-event-source-demo"
import { useEventSource } from "../../registry/hooks/use-event-source"

class MockEventSource extends EventTarget {
  static readonly CONNECTING = 0
  static readonly OPEN = 1
  static readonly CLOSED = 2
  static instances: MockEventSource[] = []

  readyState = MockEventSource.CONNECTING
  close = vi.fn(() => {
    this.readyState = MockEventSource.CLOSED
  })

  constructor(
    public url: string,
    public options: EventSourceInit
  ) {
    super()
    MockEventSource.instances.push(this)
  }

  open() {
    this.readyState = MockEventSource.OPEN
    this.dispatchEvent(new Event("open"))
  }

  fail(retry = true) {
    this.readyState = retry
      ? MockEventSource.CONNECTING
      : MockEventSource.CLOSED
    const error = new Event("error")
    this.dispatchEvent(error)
    return error
  }

  message(data: string, name = "message") {
    this.dispatchEvent(
      new MessageEvent(name, { data, lastEventId: "event-id" })
    )
  }
}

function source() {
  const latest = MockEventSource.instances[MockEventSource.instances.length - 1]
  if (!latest) throw new Error("Expected an event stream")
  return latest
}

describe("useEventSource", () => {
  beforeEach(() => {
    MockEventSource.instances = []
    vi.stubGlobal("EventSource", MockEventSource)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("starts idle, connects explicitly, and closes when disabled", () => {
    const { result, rerender } = renderHook(
      ({ url }: { url: string | null }) => useEventSource(url),
      { initialProps: { url: null as string | null } }
    )

    expect(result.current.status).toBe("idle")
    expect(MockEventSource.instances).toHaveLength(0)

    rerender({ url: "/events" })
    const connection = source()
    expect(connection.url).toBe("/events")
    expect(result.current.status).toBe("connecting")
    act(() => connection.open())
    expect(result.current.status).toBe("open")

    rerender({ url: null })
    expect(connection.close).toHaveBeenCalledOnce()
    expect(result.current).toEqual({
      status: "idle",
      latestEvent: null,
      error: null,
    })
  })

  it("keeps raw event data and ignores non-matching events", () => {
    const { result } = renderHook(() =>
      useEventSource("/events", {
        eventName: "progress",
        withCredentials: true,
      })
    )

    const connection = source()
    expect(connection.options).toEqual({ withCredentials: true })
    act(() => connection.message("ignore me"))
    expect(result.current.latestEvent).toBeNull()
    act(() => connection.message('{"step":2}', "progress"))
    expect(result.current.latestEvent?.data).toBe('{"step":2}')
    expect(result.current.latestEvent?.lastEventId).toBe("event-id")
  })

  it("reports reconnecting and terminal errors without opening another stream", () => {
    const { result } = renderHook(() => useEventSource("/events"))
    const connection = source()
    const count = MockEventSource.instances.length

    act(() => {
      connection.open()
      connection.message("old event")
    })
    let retryError: Event | undefined
    act(() => {
      retryError = connection.fail()
    })
    expect(result.current.status).toBe("connecting")
    expect(result.current.error).toBe(retryError)
    expect(result.current.latestEvent?.data).toBe("old event")

    act(() => connection.open())
    expect(result.current.status).toBe("open")
    expect(result.current.error).toBeNull()

    act(() => {
      connection.fail(false)
    })
    expect(result.current.status).toBe("closed")
    expect(MockEventSource.instances).toHaveLength(count)
  })

  it("does not confuse an event named error with a connection error", () => {
    const { result } = renderHook(() =>
      useEventSource("/events", { eventName: "error" })
    )
    const connection = source()
    act(() => connection.open())
    act(() => connection.message("job failed", "error"))
    expect(result.current.status).toBe("open")
    expect(result.current.error).toBeNull()
    expect(result.current.latestEvent?.data).toBe("job failed")
  })

  it("ignores a retired stream and closes the active stream on unmount", () => {
    const { result, rerender, unmount } = renderHook(
      ({ url }) => useEventSource(url),
      { initialProps: { url: "/first" } }
    )

    const first = source()
    act(() => first.message("first result"))
    rerender({ url: "/second" })
    const second = source()
    expect(first.close).toHaveBeenCalledOnce()
    expect(result.current.latestEvent).toBeNull()

    act(() => {
      second.message("second result")
      first.message("late old result")
    })
    expect(result.current.latestEvent?.data).toBe("second result")

    unmount()
    expect(second.close).toHaveBeenCalledOnce()
  })

  it("reports unsupported browsers and constructor errors", () => {
    vi.stubGlobal("EventSource", undefined)
    const unsupported = renderHook(() => useEventSource("/events"))
    expect(unsupported.result.current.status).toBe("unsupported")
    unsupported.unmount()

    const error = new Error("Invalid event stream URL")
    vi.stubGlobal(
      "EventSource",
      class {
        constructor() {
          throw error
        }
      }
    )
    const closed = renderHook(() => useEventSource("/events"))
    expect(closed.result.current.status).toBe("closed")
    expect(closed.result.current.error).toBe(error)
  })
})

describe("useEventSource demo", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("closes the local connection and revokes its URL on finish, stop, and unmount", () => {
    MockEventSource.instances = []
    const createObjectURL = vi
      .fn()
      .mockReturnValueOnce("blob:fixture-1")
      .mockReturnValueOnce("blob:fixture-2")
      .mockReturnValueOnce("blob:fixture-3")
    const revokeObjectURL = vi.fn()
    vi.stubGlobal("EventSource", MockEventSource)
    vi.stubGlobal(
      "URL",
      class extends URL {
        static createObjectURL = createObjectURL
        static revokeObjectURL = revokeObjectURL
      }
    )

    const { unmount } = render(<UseEventSourceDemo />)

    fireEvent.click(screen.getByRole("button", { name: "Start demo" }))
    const first = source()
    expect(first.url).toBe("blob:fixture-1")
    act(() => {
      first.dispatchEvent(
        new MessageEvent("progress", { data: "Done", lastEventId: "3" })
      )
    })
    expect(screen.getByText("Connection: complete")).toBeTruthy()
    expect(screen.getByText("#3 Done")).toBeTruthy()
    expect(first.close).toHaveBeenCalledOnce()
    expect(revokeObjectURL).toHaveBeenNthCalledWith(1, "blob:fixture-1")

    fireEvent.click(screen.getByRole("button", { name: "Start demo" }))
    const second = source()
    fireEvent.click(screen.getByRole("button", { name: "Disconnect" }))
    expect(second.close).toHaveBeenCalledOnce()
    expect(revokeObjectURL).toHaveBeenNthCalledWith(2, "blob:fixture-2")

    fireEvent.click(screen.getByRole("button", { name: "Start demo" }))
    const third = source()
    unmount()
    expect(third.close).toHaveBeenCalledOnce()
    expect(revokeObjectURL).toHaveBeenNthCalledWith(3, "blob:fixture-3")
  })
})
