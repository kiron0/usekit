import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
} from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import UseReactionTimerDemo from "../../registry/examples/use-reaction-timer-demo"
import { useReactionTimer } from "../../registry/hooks/use-reaction-timer"

describe("useReactionTimer", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it("waits for the random cue, then measures one reaction", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.5)
    let now = 1000
    vi.spyOn(performance, "now").mockImplementation(() => now)
    const { result } = renderHook(() =>
      useReactionTimer({ minDelay: 100, maxDelay: 200 })
    )

    expect(result.current.status).toBe("idle")
    act(() => result.current.press())
    expect(result.current.reactionMs).toBeNull()

    act(() => result.current.start())
    expect(result.current.status).toBe("waiting")
    act(() => vi.advanceTimersByTime(149))
    expect(result.current.status).toBe("waiting")
    act(() => vi.advanceTimersByTime(1))
    expect(result.current.status).toBe("ready")

    now = 1123.5
    act(() => result.current.press())
    expect(result.current.status).toBe("finished")
    expect(result.current.reactionMs).toBe(123.5)

    now = 2000
    act(() => result.current.press())
    expect(result.current.reactionMs).toBe(123.5)

    act(() => result.current.start())
    expect(result.current.status).toBe("waiting")
    expect(result.current.reactionMs).toBeNull()
    act(() => result.current.reset())
  })

  it("rejects an early press and cancels the cue", () => {
    const { result } = renderHook(() =>
      useReactionTimer({ minDelay: 500, maxDelay: 500 })
    )

    act(() => {
      result.current.start()
      result.current.press()
    })
    expect(result.current.status).toBe("too-early")
    expect(result.current.reactionMs).toBeNull()
    act(() => vi.advanceTimersByTime(1000))
    expect(result.current.status).toBe("too-early")
  })

  it("does not restart a live round and cancels on reset and unmount", () => {
    const { result, unmount } = renderHook(() =>
      useReactionTimer({ minDelay: 200, maxDelay: 200 })
    )
    const initialTimers = vi.getTimerCount()

    act(() => {
      result.current.start()
      vi.advanceTimersByTime(100)
      result.current.start()
    })
    expect(vi.getTimerCount()).toBe(initialTimers + 1)
    act(() => vi.advanceTimersByTime(100))
    expect(result.current.status).toBe("ready")
    act(() => result.current.start())
    expect(result.current.status).toBe("ready")

    act(() => {
      result.current.reset()
      result.current.start()
      result.current.reset()
    })
    expect(result.current.status).toBe("idle")
    expect(vi.getTimerCount()).toBe(initialTimers)
    act(() => vi.advanceTimersByTime(500))
    expect(result.current.status).toBe("idle")

    act(() => result.current.start())
    expect(vi.getTimerCount()).toBe(initialTimers + 1)
    unmount()
    expect(vi.getTimerCount()).toBe(initialTimers)
  })

  it("sorts reversed bounds and caps out-of-range delays", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.999)
    const { result } = renderHook(() =>
      useReactionTimer({ minDelay: 99_999, maxDelay: 9999 })
    )

    act(() => result.current.start())
    act(() => vi.advanceTimersByTime(9999))
    expect(result.current.status).toBe("waiting")
    act(() => vi.advanceTimersByTime(1))
    expect(result.current.status).toBe("ready")
  })

  it("keeps the same focusable button and announces the cue and result in text", () => {
    vi.spyOn(Math, "random").mockReturnValue(0)
    let now = 50
    vi.spyOn(performance, "now").mockImplementation(() => now)
    render(<UseReactionTimerDemo />)
    const control = screen.getByRole("button", { name: "Start round" })

    act(() => control.focus())
    fireEvent.click(control)
    expect(screen.getByRole("button", { name: "Wait for the cue" })).toBe(
      control
    )
    act(() => vi.advanceTimersByTime(1000))
    expect(screen.getByRole("button", { name: "Press now" })).toBe(control)
    expect(document.activeElement).toBe(control)
    expect(screen.getByRole("status").textContent).toContain("Press the button")

    now = 275
    fireEvent.click(control)
    expect(screen.getByRole("status").textContent).toContain("225 ms")
    fireEvent.click(screen.getByRole("button", { name: "Reset" }))
    expect(screen.getByRole("button", { name: "Start round" })).toBe(control)
  })
})
