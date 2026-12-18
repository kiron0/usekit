import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  useRovingFocus,
  type UseRovingFocusOptions,
} from "../../registry/hooks/use-roving-focus"

const items = [{ id: "a" }, { id: "b", disabled: true }, { id: "c" }]

function Toolbar({
  options,
  hideFirst = false,
}: {
  options?: UseRovingFocusOptions
  hideFirst?: boolean
}) {
  const visible = hideFirst ? items.slice(1) : items
  const { getItemProps } = useRovingFocus(visible, options)
  return (
    <div role="toolbar" aria-label="Test toolbar">
      {visible.map(({ id, disabled }) => (
        <button
          key={id}
          type="button"
          disabled={disabled}
          {...getItemProps<HTMLButtonElement>(id)}
        >
          {id}
        </button>
      ))}
    </div>
  )
}

const button = (name: string) => screen.getByRole("button", { name })

describe("useRovingFocus", () => {
  it("keeps one tab stop, skips disabled items, and wraps", () => {
    render(<Toolbar />)
    expect([
      button("a").tabIndex,
      button("b").tabIndex,
      button("c").tabIndex,
    ]).toEqual([0, -1, -1])
    act(() => button("a").focus())
    fireEvent.keyDown(button("a"), { key: "ArrowRight" })
    expect(document.activeElement).toBe(button("c"))
    expect([
      button("a").tabIndex,
      button("b").tabIndex,
      button("c").tabIndex,
    ]).toEqual([-1, -1, 0])
    fireEvent.keyDown(button("c"), { key: "ArrowRight" })
    expect(document.activeElement).toBe(button("a"))
  })

  it("uses the selected axis and does not trap Tab", () => {
    render(<Toolbar options={{ orientation: "vertical", loop: false }} />)
    act(() => button("a").focus())
    expect(fireEvent.keyDown(button("a"), { key: "ArrowRight" })).toBe(true)
    expect(fireEvent.keyDown(button("a"), { key: "Tab" })).toBe(true)
    fireEvent.keyDown(button("a"), { key: "ArrowDown" })
    fireEvent.keyDown(button("c"), { key: "ArrowDown" })
    expect(document.activeElement).toBe(button("c"))
  })

  it("reverses horizontal arrows in RTL and handles Home and End", () => {
    render(<Toolbar options={{ direction: "rtl", defaultActiveId: "c" }} />)
    expect(button("c").tabIndex).toBe(0)
    act(() => button("c").focus())
    fireEvent.keyDown(button("c"), { key: "ArrowRight" })
    expect(document.activeElement).toBe(button("a"))
    fireEvent.keyDown(button("a"), { key: "End" })
    expect(document.activeElement).toBe(button("c"))
    fireEvent.keyDown(button("c"), { key: "Home" })
    expect(document.activeElement).toBe(button("a"))
  })

  it("falls back to an enabled tab stop when the active item disappears", () => {
    const { rerender } = render(<Toolbar />)
    expect(button("a").tabIndex).toBe(0)
    rerender(<Toolbar hideFirst />)
    expect(button("b").tabIndex).toBe(-1)
    expect(button("c").tabIndex).toBe(0)
    expect(document.activeElement).not.toBe(button("c"))
  })
})
