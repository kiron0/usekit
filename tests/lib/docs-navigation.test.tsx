import { usePathname } from "next/navigation"
import { fireEvent, render, screen } from "@testing-library/react"
import { ThemeProvider } from "next-themes"
import { afterEach, expect, it, vi } from "vitest"

import { DocsNav } from "@/components/docs-nav"
import { ModeSwitcher } from "@/components/mode-switcher"

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }))

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  localStorage.clear()
  sessionStorage.clear()
  document.documentElement.classList.remove("dark", "light")
  document.documentElement.style.removeProperty("color-scheme")
})

it("switches light and dark by click or D, leaving typing and browser shortcuts alone", () => {
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addListener: vi.fn(),
    removeListener: vi.fn(),
  }))
  render(
    <ThemeProvider attribute="class" defaultTheme="system">
      <ModeSwitcher />
      <input aria-label="Search" />
    </ThemeProvider>
  )
  const root = document.documentElement
  expect(root.classList.contains("light")).toBe(true)
  expect(fireEvent(document, new Event("keydown", { cancelable: true }))).toBe(
    true
  )
  expect(localStorage.getItem("theme")).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: "Toggle theme" }))
  expect(root.classList.contains("dark")).toBe(true)
  fireEvent.keyDown(screen.getByRole("textbox"), { key: "d" })
  fireEvent.keyDown(document, { key: "d", ctrlKey: true })
  fireEvent.keyDown(document, { key: "d", repeat: true })
  expect(root.classList.contains("dark")).toBe(true)
  fireEvent.keyDown(document, { key: "D" })
  expect(root.classList.contains("light")).toBe(true)
  expect(localStorage.getItem("theme")).toBe("light")
})

it("centers offscreen links, preserves visible ones and restores a manual position on reload", () => {
  const config = {
    mainNav: [],
    sidebarNav: [
      {
        title: "Hooks",
        items: [
          { title: "useCounter", href: "/docs/hooks/use-counter", items: [] },
          { title: "useToggle", href: "/docs/hooks/use-toggle", items: [] },
        ],
      },
    ],
  }
  vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(600)
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
    function (this: Element) {
      if (this.tagName === "NAV") return new DOMRect(0, 74, 224, 600)
      return new DOMRect(
        0,
        this.textContent === "useToggle" ? 900 : 140,
        120,
        30
      )
    }
  )
  vi.mocked(usePathname).mockReturnValue("/docs/hooks/use-toggle")
  const view = render(<DocsNav config={config} />)
  const nav = screen.getByRole("navigation")
  expect(nav.scrollTop).toBe(541)
  vi.mocked(usePathname).mockReturnValue("/docs/hooks/use-counter")
  view.rerender(<DocsNav config={config} />)
  expect(nav.scrollTop).toBe(541)
  nav.scrollTop = 320
  fireEvent(window, new Event("pagehide"))
  view.unmount()
  render(<DocsNav config={config} />)
  expect(screen.getByRole("navigation").scrollTop).toBe(320)
})
