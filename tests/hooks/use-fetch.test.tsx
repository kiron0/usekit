import { act, renderHook, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { useFetch } from "../../registry/hooks/use-fetch"

describe("useFetch", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("fetches json data and reuses cached results for the same url", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: vi.fn().mockResolvedValue({ id: 1, name: "alpha" }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: vi.fn().mockResolvedValue({ id: 2, name: "beta" }),
      })
    const options = { cache: true }

    vi.stubGlobal("fetch", fetchMock)

    const { result, rerender } = renderHook(
      ({ url }) => useFetch<{ id: number; name: string }>(url, options),
      {
        initialProps: { url: "/api/items" },
      }
    )

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.data).toEqual({ id: 1, name: "alpha" })
    expect(result.current.error).toBeUndefined()
    expect(fetchMock.mock.calls[0][1]).not.toHaveProperty("cache")
    expect(fetchMock).toHaveBeenCalledTimes(1)

    rerender({ url: "/api/other" })

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.data).toEqual({ id: 2, name: "beta" })
    expect(fetchMock).toHaveBeenCalledTimes(2)

    rerender({ url: "/api/items" })

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.data).toEqual({ id: 1, name: "alpha" })
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it("fetches once when options are passed inline", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue({ ok: true }),
    })
    vi.stubGlobal("fetch", fetchMock)

    const { result, rerender } = renderHook(() =>
      useFetch("/api/inline", { headers: { accept: "application/json" } })
    )

    await waitFor(() => expect(result.current.loading).toBe(false))
    rerender()
    rerender()

    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it("surfaces response errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      })
    )

    const { result } = renderHook(() => useFetch("/api/fail"))

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.data).toBeUndefined()
    expect(result.current.error?.message).toBe("HTTP error! Status: 500")
  })

  it("isolates cached results by headers and clears previous data while loading", async () => {
    const fetchMock = vi.fn(async (_url: string, init: RequestInit) => ({
      ok: true,
      json: async () => new Headers(init.headers).get("x-user"),
    }))
    vi.stubGlobal("fetch", fetchMock)
    const { result, rerender } = renderHook(
      (user: string) =>
        useFetch("/profile", { cache: true, headers: { "x-user": user } }),
      { initialProps: "a" }
    )
    await waitFor(() => expect(result.current.data).toBe("a"))
    rerender("b")
    expect(result.current.loading).toBe(true)
    expect(result.current.data).toBeUndefined()
    await waitFor(() => expect(result.current.data).toBe("b"))
    rerender("a")
    await waitFor(() => expect(result.current.data).toBe("a"))
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it("honors caller cancellation even if the transport is still pending", async () => {
    const controller = new AbortController()
    const mock = vi.fn(() => new Promise(() => {}))
    vi.stubGlobal("fetch", mock)
    const { result } = renderHook(() =>
      useFetch("/slow", { signal: controller.signal })
    )
    await waitFor(() => expect(mock).toHaveBeenCalled())
    act(() => controller.abort())
    expect(result.current.loading).toBe(false)
    expect(result.current.error?.name).toBe("AbortError")
  })

  it("does not repeat a request when an inline cancellation signal is recreated", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 204 })
    vi.stubGlobal("fetch", fetchMock)
    const { result, rerender } = renderHook(() =>
      useFetch("/empty", { signal: new AbortController().signal })
    )
    await waitFor(() => expect(result.current.loading).toBe(false))
    rerender()
    expect(result.current.error).toBeUndefined()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})
