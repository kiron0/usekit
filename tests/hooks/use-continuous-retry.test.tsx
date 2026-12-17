import { act, renderHook, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { useContinuousRetry } from "../../registry/hooks/use-continuous-retry"

describe("useContinuousRetry", () => {
  it("retries until the callback resolves truthy", async () => {
    const callback = vi
      .fn<() => boolean>()
      .mockReturnValueOnce(false)
      .mockReturnValueOnce(false)
      .mockReturnValueOnce(true)

    const { result } = renderHook(() =>
      useContinuousRetry(callback, 1, { maxRetries: 5 })
    )

    expect(result.current).toBe(false)

    await waitFor(() => expect(result.current).toBe(true))
    expect(callback).toHaveBeenCalledTimes(3)
  })

  it("stops after success with an inline callback", async () => {
    vi.useFakeTimers()
    try {
      const check = vi.fn(() => true)
      const { result, rerender } = renderHook(() =>
        useContinuousRetry(() => check(), 100)
      )
      await act(async () => {
        await vi.advanceTimersByTimeAsync(100)
      })
      rerender()
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1000)
      })
      expect(result.current).toBe(true)
      expect(check).toHaveBeenCalledTimes(1)
    } finally {
      vi.useRealTimers()
    }
  })
})
