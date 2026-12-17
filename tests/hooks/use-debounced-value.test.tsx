import { act, renderHook } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { useDebouncedValue } from "../../registry/hooks/use-debounced-value"

describe("useDebouncedValue", () => {
  afterEach(() => {
    vi.useRealTimers()
  })
  it("returns the initial value and only settles after typing stops", () => {
    vi.useFakeTimers()
    const { result, rerender, unmount } = renderHook(
      (text: string) => useDebouncedValue(text, 200),
      { initialProps: "a" }
    )
    rerender("ab")
    act(() => {
      vi.advanceTimersByTime(150)
    })
    rerender("abc")
    act(() => {
      vi.advanceTimersByTime(199)
    })
    expect(result.current).toBe("a")
    act(() => {
      vi.advanceTimersByTime(1)
    })
    expect(result.current).toBe("abc")
    rerender("abcd")
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
  it("treats functions as values", () => {
    vi.useFakeTimers()
    const a = vi.fn(),
      b = vi.fn()
    const { result, rerender } = renderHook(
      (fn: () => void) => useDebouncedValue(fn),
      { initialProps: a }
    )
    rerender(b)
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(result.current).toBe(b)
    expect(a).not.toHaveBeenCalled()
    expect(b).not.toHaveBeenCalled()
  })
})
