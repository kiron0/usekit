import { act, renderHook } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { usePolling } from "../../registry/hooks/use-polling"

describe("usePolling", () => {
  afterEach(() => {
    vi.useRealTimers()
  })
  it("waits for each request, uses the latest callback and recovers after an error", async () => {
    vi.useFakeTimers()
    let finish!: (value: number) => void
    const pending = new Promise<number>((resolve) => {
      finish = resolve
    })
    const poll = vi
      .fn<() => Promise<number>>()
      .mockReturnValueOnce(pending)
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValue(3)
    const { result, rerender } = renderHook(
      (scale: number) => usePolling(async () => scale * (await poll()), 100),
      { initialProps: 1 }
    )
    await act(async () => {
      await vi.advanceTimersByTimeAsync(500)
    })
    expect(poll).toHaveBeenCalledTimes(1)
    expect(result.current.isFetching).toBe(true)
    await act(async () => {
      finish(1)
    })
    rerender(2)
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100)
    })
    expect(result.current.data).toBe(1)
    expect(result.current.error?.message).toBe("offline")
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100)
    })
    expect(result.current).toEqual({ data: 6, error: null, isFetching: false })
  })
  it("aborts stale work on key changes, pause and unmount", async () => {
    vi.useFakeTimers()
    const signals: AbortSignal[] = []
    let resolve!: (value: string) => void
    const old = new Promise<string>((done) => {
      resolve = done
    })
    const { result, rerender, unmount } = renderHook(
      ({ key, enabled }) =>
        usePolling(
          async (signal) => {
            signals.push(signal)
            return key === "a" ? old : key
          },
          enabled ? 100 : null,
          key
        ),
      { initialProps: { key: "a", enabled: true } }
    )
    await act(async () => {})
    rerender({ key: "b", enabled: true })
    await act(async () => {
      resolve("stale")
    })
    expect(signals[0].aborted).toBe(true)
    expect(result.current.data).toBe("b")
    rerender({ key: "b", enabled: false })
    await act(async () => {
      await vi.advanceTimersByTimeAsync(500)
    })
    expect(signals).toHaveLength(2)
    expect(signals[1].aborted).toBe(true)
    rerender({ key: "b", enabled: true })
    await act(async () => {})
    unmount()
    expect(signals[2].aborted).toBe(true)
  })
})
