import { act, renderHook } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { useTextSelection } from "../../registry/hooks/use-text-selection"

const fixture = () => {
  const region = document.createElement("div")
  const inside = document.createElement("p")
  const outside = document.createElement("p")
  inside.textContent = "Select this."
  outside.textContent = "Not this."
  region.append(inside)
  document.body.append(region, outside)
  return { region, inside, outside }
}

function select(start: Node, end: Node = start) {
  const range = document.createRange()
  range.setStart(start, 0)
  range.setEnd(end, end.textContent?.length ?? 0)
  const selection = document.getSelection()!
  selection.removeAllRanges()
  selection.addRange(range)
  return range
}

function notify() {
  act(() => document.dispatchEvent(new Event("selectionchange")))
}

afterEach(() => {
  document.getSelection()?.removeAllRanges()
  document.body.replaceChildren()
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe("useTextSelection", () => {
  it("reports selected page text without requiring an element scope", () => {
    const { outside } = fixture()
    const { result } = renderHook(() => useTextSelection())
    select(outside.firstChild!)
    notify()

    expect(result.current.text).toBe("Not this.")
  })

  it("returns scoped text and viewport bounds, then clears a collapsed selection", () => {
    const { region, inside } = fixture()
    const scope = { current: region }
    const { result } = renderHook(() => useTextSelection(scope))
    const range = select(inside.firstChild!)
    Object.assign(range, {
      getBoundingClientRect: () => new DOMRect(10, 20, 40, 15),
    })
    notify()

    expect(result.current).toEqual({
      text: "Select this.",
      rect: { top: 20, right: 50, bottom: 35, left: 10, width: 40, height: 15 },
    })

    document.getSelection()?.collapse(inside.firstChild!, 0)
    notify()
    expect(result.current).toEqual({ text: "", rect: null })
  })

  it("rejects outside or crossing ranges and never falls back for a null ref", () => {
    const { region, inside, outside } = fixture()
    const scope = { current: region as HTMLElement | null }
    const { result } = renderHook(() => useTextSelection(scope))

    select(inside.firstChild!, outside.firstChild!)
    notify()
    expect(result.current.text).toBe("")

    select(outside.firstChild!)
    notify()
    expect(result.current.text).toBe("")

    scope.current = null
    select(inside.firstChild!)
    notify()
    expect(result.current).toEqual({ text: "", rect: null })
  })

  it("does not read selected input values", () => {
    const input = document.createElement("input")
    input.value = "Input value"
    document.body.append(input)
    const { result } = renderHook(() => useTextSelection())

    input.focus()
    input.setSelectionRange(0, input.value.length)
    notify()

    expect(result.current).toEqual({ text: "", rect: null })
  })

  it("updates bounds after scrolling and cancels pending work on unmount", () => {
    vi.useFakeTimers()
    const { inside } = fixture()
    let top = 20
    const range = select(inside.firstChild!)
    const measure = vi.fn(() => new DOMRect(10, top, 40, 15))
    Object.assign(range, { getBoundingClientRect: measure })
    const { result, unmount } = renderHook(() => useTextSelection())
    act(() => vi.advanceTimersByTime(20))
    expect(result.current.rect?.top).toBe(20)

    top = 4
    act(() => {
      inside.dispatchEvent(new Event("scroll"))
      window.dispatchEvent(new Event("resize"))
      vi.advanceTimersByTime(20)
    })
    expect(result.current.rect?.top).toBe(4)

    window.dispatchEvent(new Event("resize"))
    unmount()
    const calls = measure.mock.calls.length
    act(() => vi.advanceTimersByTime(20))
    notify()
    expect(measure).toHaveBeenCalledTimes(calls)
  })
})
