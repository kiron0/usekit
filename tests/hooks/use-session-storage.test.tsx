import { act, renderHook } from "@testing-library/react"
import { beforeEach, describe, expect, it } from "vitest"

import { useSessionStorage } from "../../registry/hooks/use-session-storage"

describe("useSessionStorage", () => {
  beforeEach(() => {
    window.sessionStorage.clear()
  })

  it("reads from sessionStorage, writes updates, and handles storage events", () => {
    window.sessionStorage.setItem("draft", JSON.stringify("hello"))

    const { result } = renderHook(() => useSessionStorage("draft", "empty"))

    expect(result.current[0]).toBe("hello")

    act(() => {
      result.current[1]((prev) => `${prev} world`)
    })
    expect(result.current[0]).toBe("hello world")
    expect(window.sessionStorage.getItem("draft")).toBe(
      JSON.stringify("hello world")
    )

    act(() => {
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: "draft",
          newValue: JSON.stringify("shared"),
          storageArea: window.sessionStorage,
        })
      )
    })

    expect(result.current[0]).toBe("shared")
  })

  it("applies back-to-back functional updates against the latest state", () => {
    const { result } = renderHook(() => useSessionStorage("draft", "a"))

    act(() => {
      result.current[1]((prev) => `${prev}b`)
      result.current[1]((prev) => `${prev}c`)
    })

    expect(result.current[0]).toBe("abc")
    expect(window.sessionStorage.getItem("draft")).toBe(JSON.stringify("abc"))
  })

  it("reads a new key without copying the previous value or echoing external removals", () => {
    const storage = window.sessionStorage
    storage.setItem("second", "42")
    const { result, rerender } = renderHook(
      (key: string) => useSessionStorage(key, 0),
      { initialProps: "first" }
    )
    act(() => result.current[1](5))
    rerender("second")
    expect(result.current[0]).toBe(42)
    expect(storage.getItem("second")).toBe("42")
    act(() => {
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: "second",
          newValue: "99",
          storageArea: window.localStorage,
        })
      )
    })
    expect(result.current[0]).toBe(42)
    act(() => {
      storage.clear()
      window.dispatchEvent(
        new StorageEvent("storage", { key: null, storageArea: storage })
      )
    })
    expect(result.current[0]).toBe(0)
    expect(storage.getItem("second")).toBeNull()
  })

  it("persists the draft even when its editor closes in the same action", () => {
    const { result, unmount } = renderHook(() => useSessionStorage("draft", ""))
    act(() => {
      result.current[1]("saved")
      unmount()
    })
    expect(sessionStorage.getItem("draft")).toBe(JSON.stringify("saved"))
  })
})
