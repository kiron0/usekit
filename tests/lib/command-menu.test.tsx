import { fireEvent, render, screen, within } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { CommandMenu } from "@/components/command-menu"

const { push, setTheme } = vi.hoisted(() => ({
  push: vi.fn(),
  setTheme: vi.fn(),
}))

vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }))
vi.mock("next-themes", () => ({ useTheme: () => ({ setTheme }) }))

const scrollIntoView = Element.prototype.scrollIntoView

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
      unobserve() {}
    }
  )
  Element.prototype.scrollIntoView = vi.fn()
})

afterEach(() => {
  Element.prototype.scrollIntoView = scrollIntoView
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

it("opens search from the keyboard and selects the requested hook after an empty search", () => {
  render(<CommandMenu />)
  expect(fireEvent(document, new Event("keydown", { cancelable: true }))).toBe(
    true
  )
  expect(screen.queryByRole("dialog")).toBeNull()
  fireEvent.keyDown(document, { key: "k", ctrlKey: true })
  const input = screen.getByRole("combobox", { name: "Search documentation" })
  expect(document.activeElement).toBe(input)
  expect(screen.getAllByText("Installation")).toHaveLength(1)
  expect(screen.getAllByText("Changelog")).toHaveLength(1)
  fireEvent.change(input, { target: { value: "zzzzzz" } })
  expect(screen.getByText("No matches found")).toBeTruthy()
  fireEvent.change(input, { target: { value: "counter" } })
  expect(screen.getByRole("option", { selected: true }).textContent).toContain(
    "useCounter"
  )
  fireEvent.keyDown(input, { key: "Enter" })
  expect(push).toHaveBeenCalledWith("/docs/hooks/use-counter")
  expect(screen.queryByRole("dialog")).toBeNull()
})

it("matches hook categories and slugs and keeps theme commands accessible", () => {
  render(
    <>
      <input aria-label="Example" />
      <CommandMenu />
    </>
  )
  fireEvent.keyDown(screen.getByLabelText("Example"), { key: "/" })
  expect(screen.queryByRole("dialog")).toBeNull()
  fireEvent.keyDown(document, { key: "/" })
  const dialog = within(screen.getByRole("dialog"))
  const input = dialog.getByRole("combobox")
  fireEvent.change(input, { target: { value: "storage & privacy" } })
  expect(dialog.getByText("useLocalStorage")).toBeTruthy()
  fireEvent.change(input, { target: { value: "use-local-storage" } })
  expect(dialog.getAllByRole("option")).toHaveLength(1)
  fireEvent.change(input, { target: { value: "theme" } })
  expect(dialog.getAllByRole("option")).toHaveLength(2)
  fireEvent.change(input, { target: { value: "dark" } })
  fireEvent.keyDown(input, { key: "Enter" })
  expect(setTheme).toHaveBeenCalledWith("dark")
  expect(screen.queryByRole("dialog")).toBeNull()
})
