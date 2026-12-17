import { act, renderHook, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { useScript } from "../../registry/hooks/use-script"

describe("useScript", () => {
  afterEach(() => {
    document
      .querySelectorAll('script[src^="https://example.com/"]')
      .forEach((node) => {
        node.remove()
      })
  })

  it("creates a script tag, tracks load state, and applies custom attributes", async () => {
    const { result } = renderHook(() =>
      useScript("https://example.com/sdk.js", {
        customAttributes: {
          "data-test": "sdk",
          crossorigin: "anonymous",
        },
      })
    )

    const script = document.querySelector(
      'script[src="https://example.com/sdk.js"]'
    ) as HTMLScriptElement

    expect(result.current).toBe("loading")
    expect(script).toBeTruthy()
    expect(script.getAttribute("data-test")).toBe("sdk")
    expect(script.getAttribute("crossorigin")).toBe("anonymous")

    act(() => {
      script.dispatchEvent(new Event("load"))
    })

    await waitFor(() => expect(result.current).toBe("ready"))
    expect(script.getAttribute("data-status")).toBe("ready")
  })

  it("updates subscribers to an existing script and resets on a new URL", () => {
    const src = "https://example.com/shared.js"
    const first = renderHook(() => useScript(src))
    const second = renderHook(({ url }) => useScript(url), {
      initialProps: { url: src },
    })
    act(() => {
      document
        .querySelector(`script[src="${src}"]`)
        ?.dispatchEvent(new Event("load"))
    })
    expect(first.result.current).toBe("ready")
    expect(second.result.current).toBe("ready")
    second.rerender({ url: "https://example.com/other.js" })
    expect(second.result.current).toBe("loading")
  })

  it("removes the injected script on unmount when configured", () => {
    const { unmount } = renderHook(() =>
      useScript("https://example.com/remove-me.js", {
        removeOnUnmount: true,
      })
    )

    expect(
      document.querySelector('script[src="https://example.com/remove-me.js"]')
    ).toBeTruthy()

    unmount()

    expect(
      document.querySelector('script[src="https://example.com/remove-me.js"]')
    ).toBeNull()
  })

  it("keeps a shared script until the last subscriber leaves", () => {
    const src = "https://example.com/sdk.js"
    const first = renderHook(() => useScript(src, { removeOnUnmount: true }))
    const second = renderHook(() => useScript(src))
    first.unmount()
    const script = document.querySelector('script[src="' + src + '"]')
    expect(script).toBeTruthy()
    act(() => {
      script?.dispatchEvent(new Event("load"))
    })
    expect(second.result.current).toBe("ready")
    second.unmount()
    expect(script?.isConnected).toBe(false)
  })

  it("remembers loads that happen between subscribers", () => {
    const src = "https://example.com/late.js"
    const first = renderHook(() => useScript(src))
    first.unmount()
    document
      .querySelector('script[src="' + src + '"]')
      ?.dispatchEvent(new Event("load"))
    const second = renderHook(() => useScript(src))
    expect(second.result.current).toBe("ready")
  })
})
