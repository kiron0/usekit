import { renderHook } from "@testing-library/react"
import { expect, it } from "vitest"

import { useBeforeUnload } from "../../registry/hooks/use-before-unload"

it("warns only while enabled and removes the handler on unmount", () => {
  const leave = () =>
    window.dispatchEvent(new Event("beforeunload", { cancelable: true }))
  const { rerender, unmount } = renderHook(
    (dirty: boolean) => useBeforeUnload(dirty),
    { initialProps: false }
  )
  expect(leave()).toBe(true)
  rerender(true)
  expect(leave()).toBe(false)
  rerender(false)
  expect(leave()).toBe(true)
  rerender(true)
  unmount()
  expect(leave()).toBe(true)
})
