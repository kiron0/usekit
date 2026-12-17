import { renderHook } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"

import { useObjectURL } from "../../registry/hooks/use-object-url"

afterEach(() => {
  vi.unstubAllGlobals()
})
it("keeps the URL for the same file and revokes every allocation on replacement, clear or unmount", () => {
  let count = 0
  const revokeObjectURL = vi.fn()
  vi.stubGlobal(
    "URL",
    class extends URL {
      static createObjectURL = vi.fn(() => "blob:test-" + ++count)
      static revokeObjectURL = revokeObjectURL
    }
  )
  const a = new Blob(["a"]),
    b = new Blob(["b"])
  const { result, rerender, unmount } = renderHook(
    (blob: Blob | null) => useObjectURL(blob),
    { initialProps: null as Blob | null }
  )
  expect(result.current).toBeNull()
  rerender(a)
  const first = result.current
  expect(first).toBeTruthy()
  rerender(a)
  expect(result.current).toBe(first)
  expect(revokeObjectURL).not.toHaveBeenCalledWith(first)
  rerender(b)
  expect(revokeObjectURL).toHaveBeenCalledWith(first)
  expect(result.current).not.toBe(first)
  rerender(null)
  expect(result.current).toBeNull()
  rerender(a)
  unmount()
  expect(revokeObjectURL).toHaveBeenCalledTimes(count)
})
