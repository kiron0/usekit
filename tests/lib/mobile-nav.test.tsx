import { act, fireEvent, render, screen, within } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"

import { MobileNav } from "@/components/mobile-nav"
import { SiteFooter } from "@/components/site-footer"

vi.mock("next/navigation", () => ({
  usePathname: () => "/docs/hooks/use-counter",
}))

afterEach(() => vi.unstubAllGlobals())

function setupMenu() {
  const desktop = Object.assign(new EventTarget(), { matches: false })
  vi.stubGlobal("matchMedia", () => desktop)
  render(<MobileNav />)
  const trigger = screen.getByRole("button", { name: "Toggle Menu" })
  fireEvent.click(trigger)
  return { trigger, desktop }
}

it("opens a popover with UseKit navigation and closes when a hook is selected", () => {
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
