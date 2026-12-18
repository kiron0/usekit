import { act, renderHook } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, describe, expect, it, vi } from "vitest"

import { useVisualViewport } from "../../registry/hooks/use-visual-viewport"

function mockViewport() {
  const viewport = Object.assign(new EventTarget(), {
    width: 360,
    height: 620,
    offsetLeft: 3,
    offsetTop: 10,
    pageLeft: 23,
    pageTop: 110,
    scale: 1,
  })
  vi.stubGlobal("visualViewport", viewport)
  return viewport
}

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe("useVisualViewport", () => {
  it("tracks viewport resize and panning without changing an identical snapshot", () => {
    const viewport = mockViewport()
    const { result } = renderHook(useVisualViewport)
    expect(result.current).toEqual({
      width: 360,
      height: 620,
      offsetLeft: 3,
      offsetTop: 10,
      pageLeft: 23,
      pageTop: 110,
      scale: 1,
      isSupported: true,
    })

    act(() => {
      Object.assign(viewport, { scale: 2, width: 180, height: 310 })
      viewport.dispatchEvent(new Event("resize"))
    })
    expect(result.current).toMatchObject({ scale: 2, width: 180, height: 310 })

    act(() => {
      Object.assign(viewport, {
        offsetLeft: 20,
        offsetTop: 25,
        pageLeft: 40,
        pageTop: 125,
      })
      viewport.dispatchEvent(new Event("scroll"))
    })
    expect(result.current).toMatchObject({
      offsetLeft: 20,
      offsetTop: 25,
      pageLeft: 40,
      pageTop: 125,
    })

    const previous = result.current
    act(() => {
      viewport.dispatchEvent(new Event("resize"))
    })
    expect(result.current).toBe(previous)
  })

  it("tracks window-only scrolling when the viewport remains at the layout origin", () => {
    const viewport = mockViewport()
    const { result } = renderHook(useVisualViewport)

    act(() => {
      viewport.pageTop = 220
      window.dispatchEvent(new Event("scroll"))
    })

    expect(result.current).toMatchObject({ pageTop: 220, offsetTop: 10 })
  })

  it("uses window geometry when the Visual Viewport API is unavailable", () => {
    vi.stubGlobal("visualViewport", undefined)
    vi.stubGlobal("innerWidth", 800)
    vi.stubGlobal("innerHeight", 600)
    vi.stubGlobal("scrollX", 50)
    vi.stubGlobal("scrollY", 70)
    const { result } = renderHook(useVisualViewport)

    expect(result.current).toEqual({
      width: 800,
      height: 600,
      offsetLeft: 0,
      offsetTop: 0,
      pageLeft: 50,
      pageTop: 70,
      scale: 1,
      isSupported: false,
    })

    act(() => {
      vi.stubGlobal("innerHeight", 500)
      window.dispatchEvent(new Event("resize"))
    })

    expect(result.current.height).toBe(500)
  })

  it("removes all viewport and window listeners on unmount", () => {
    const viewport = mockViewport()
    const viewportAdd = vi.spyOn(viewport, "addEventListener")
    const viewportRemove = vi.spyOn(viewport, "removeEventListener")
    const windowAdd = vi.spyOn(window, "addEventListener")
    const windowRemove = vi.spyOn(window, "removeEventListener")
    const { unmount } = renderHook(useVisualViewport)

    unmount()

    for (const event of ["resize", "scroll"]) {
      const viewportCalls = viewportAdd.mock.calls.filter(
        ([name]) => name === event
      )
      const windowCalls = windowAdd.mock.calls.filter(
        ([name]) => name === event
      )
      expect(viewportCalls.length).toBeGreaterThan(0)
      expect(windowCalls.length).toBeGreaterThan(0)
      for (const [, callback] of viewportCalls) {
        expect(viewportRemove).toHaveBeenCalledWith(event, callback)
      }
      for (const [, callback] of windowCalls) {
        expect(windowRemove).toHaveBeenCalledWith(event, callback)
      }
    }
  })

  it("renders a neutral server snapshot even when a window is present", () => {
    mockViewport()
    function Probe() {
      const { width, scale, isSupported } = useVisualViewport()
      return <output>{[width, scale, isSupported].join("|")}</output>
    }

    expect(renderToString(<Probe />)).toContain("0|1|false")
  })
})
