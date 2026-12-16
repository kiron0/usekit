import { usePathname } from "next/navigation"
import { act, fireEvent, render, screen, within } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"

import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
}))

afterEach(() => vi.unstubAllGlobals())

function setupMenu() {
  vi.mocked(usePathname).mockReturnValue("/docs/hooks/use-counter")
  const desktop = Object.assign(new EventTarget(), { matches: false })
  vi.stubGlobal("matchMedia", () => desktop)
  const { rerender } = render(<MobileNav />)
  const trigger = screen.getByRole("button", { name: "Toggle Menu" })
  fireEvent.click(trigger)
  return { trigger, desktop, rerender }
}

it("keeps the menu visible until the destination route renders", () => {
  const { rerender } = setupMenu()
  const menu = screen.getByRole("dialog", { name: "Mobile menu" })
  const link = within(menu).getByText("useToggle")
  link.addEventListener("click", (e) => e.preventDefault(), { once: true })
  fireEvent.click(link)
  expect(menu.getAttribute("data-state")).toBe("open")

  vi.mocked(usePathname).mockReturnValue("/docs/hooks/use-toggle")
  rerender(<MobileNav />)
  expect(screen.queryByRole("dialog")).toBeNull()

  vi.mocked(usePathname).mockReturnValue("/docs/hooks/use-counter")
  rerender(<MobileNav />)
  expect(screen.queryByRole("dialog")).toBeNull()
})

it("opens a popover with UseKit navigation and closes on the current hook", () => {
  const { trigger } = setupMenu()
  expect(trigger.getAttribute("aria-expanded")).toBe("true")
  const menu = within(screen.getByRole("dialog", { name: "Mobile menu" }))
  expect(menu.getAllByRole("heading").map((h) => h.textContent)).toEqual([
    "Menu",
    "Sections",
    "Hooks",
    "Game Hooks",
  ])
  const current = menu.getByText("useCounter")
  expect(current.getAttribute("aria-current")).toBe("page")
  expect(menu.getByText("useToggle").getAttribute("href")).toBe(
    "/docs/hooks/use-toggle"
  )
  expect(menu.getByText("useSnakeGame").getAttribute("href")).toBe(
    "/docs/hooks/use-snake-game"
  )
  current.addEventListener("click", (e) => e.preventDefault(), { once: true })
  fireEvent.click(current)
  expect(trigger.getAttribute("aria-expanded")).toBe("false")
})

it("dismisses on Escape, a second tap, and switching to desktop", () => {
  const { trigger, desktop } = setupMenu()
  fireEvent.keyDown(document, { key: "Escape" })
  expect(trigger.getAttribute("aria-expanded")).toBe("false")
  fireEvent.click(trigger)
  fireEvent.click(trigger)
  expect(trigger.getAttribute("aria-expanded")).toBe("false")
  fireEvent.click(trigger)
  desktop.matches = true
  act(() => {
    desktop.dispatchEvent(new Event("change"))
  })
  expect(trigger.getAttribute("aria-expanded")).toBe("false")
})

it("credits shadcn alongside the author and source links", () => {
  render(<SiteFooter />)
  const footer = screen.getByRole("contentinfo")
  expect(footer.textContent).toContain("Inspired by shadcn.")
  expect(
    within(footer).getByRole("link", { name: "shadcn" }).getAttribute("href")
  ).toBe("https://ui.shadcn.com/")
})
