import { act, renderHook, waitFor } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { useSecureStorage } from "../../registry/hooks/use-secure-storage"

describe("useSecureStorage", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("encrypts stored values, restores them, and removes them", async () => {
    const { result, unmount } = renderHook(() =>
      useSecureStorage("token", "initial", {
        encryptionKey: "secret-key",
      })
    )

    await act(async () => {
      await result.current.setValue("updated")
    })

    expect(result.current.value).toBe("updated")
    const raw = window.localStorage.getItem("token")
    expect(raw).toBeTruthy()
    expect(raw).not.toContain("updated")
    unmount()

    const restored = renderHook(() =>
      useSecureStorage("token", "initial", {
        encryptionKey: "secret-key",
      })
    )
    expect(restored.result.current.value).toBe("initial")
    await waitFor(() => expect(restored.result.current.isReady).toBe(true))
    expect(restored.result.current.value).toBe("updated")

    act(() => {
      restored.result.current.remove()
    })

    expect(restored.result.current.value).toBe("initial")
    expect(window.localStorage.getItem("token")).toBeNull()
  })

  it("falls back to the initial value when the key is wrong", async () => {
    const first = renderHook(() =>
      useSecureStorage("wrong", "initial", { encryptionKey: "one" })
    )
    await act(async () => {
      await first.result.current.setValue("secret")
    })
    first.unmount()

    const second = renderHook(() =>
      useSecureStorage("wrong", "initial", { encryptionKey: "two" })
    )
    await waitFor(() => expect(second.result.current.isReady).toBe(true))
    expect(second.result.current.value).toBe("initial")
  })

  it("generates and reuses a local key when none is provided", async () => {
    const first = renderHook(() => useSecureStorage("local", 0))
    await act(async () => {
      await first.result.current.setValue((count) => count + 1)
    })
    expect(window.localStorage.getItem("local__secure_key")).toMatch(
      /^[0-9a-f]{64}$/
    )
    first.unmount()

    const second = renderHook(() => useSecureStorage("local", 0))
    await waitFor(() => expect(second.result.current.value).toBe(1))
  })

  it("expires ttl-backed values and resets to the initial value", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] })
    const { result } = renderHook(() =>
      useSecureStorage("session", "fallback", {
        encryptionKey: "secret-key",
        ttl: 500,
      })
    )

    await act(async () => {
      await result.current.setValue("short-lived")
    })

    expect(result.current.value).toBe("short-lived")

    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expect(result.current.value).toBe("fallback")
    expect(window.localStorage.getItem("session")).toBeNull()
  })
})
