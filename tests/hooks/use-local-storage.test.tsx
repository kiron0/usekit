import { act, renderHook } from "@testing-library/react"
import { beforeEach, describe, expect, it } from "vitest"

import { useLocalStorage } from "../../registry/hooks/use-local-storage"

describe("useLocalStorage", () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it("reads from localStorage, updates state, and reacts to storage events", () => {
    window.localStorage.setItem("theme", JSON.stringify("dark"))

    const { result } = renderHook(() => useLocalStorage("theme", "light"))

    expect(result.current[0]).toBe("dark")

    act(() => {
      result.current[1]("solarized")
    })
    expect(result.current[0]).toBe("solarized")
    expect(window.localStorage.getItem("theme")).toBe(
      JSON.stringify("solarized")
    )

    act(() => {
      window.dispatchEvent(
        new StorageEvent("storage", {
          key: "theme",
          newValue: JSON.stringify("contrast"),
          storageArea: window.localStorage,
        })
      )
    })

    expect(result.current[0]).toBe("contrast")
  })

  it("reads a new key without copying the previous value or echoing external removals", () => {
    const storage = window.localStorage
    storage.setItem("second", "42")
    const { result, rerender } = renderHook(
      (key: string) => useLocalStorage(key, 0),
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
          storageArea: window.sessionStorage,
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
})
