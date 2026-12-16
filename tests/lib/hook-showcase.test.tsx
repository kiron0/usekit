import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { getDocs } from "@/lib/docs"
import { HookShowcase } from "@/components/hook-showcase"

it("links every homepage demo to published documentation", () => {
  render(<HookShowcase hooks={["use-counter"]} />)
  const routes = new Set(getDocs().map(({ doc }) => doc.slug))
  expect(screen.getAllByRole("article")).toHaveLength(8)
  for (const link of screen.getAllByRole("link")) {
    expect(routes.has(link.getAttribute("href")!)).toBe(true)
  }
})

it("updates the reading goal, checklist and pixel history independently", () => {
  render(<HookShowcase hooks={[]} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click("Read one more page")
  fireEvent.change(screen.getByLabelText("New task"), {
    target: { value: "Check dark mode" },
  })
  click("Add task")
  const pixel = screen.getByRole("button", { name: "Pixel 1" })
  fireEvent.click(pixel)
  expect(pixel.getAttribute("aria-pressed")).toBe("true")
  click("Undo")
  expect(pixel.getAttribute("aria-pressed")).toBe("false")
  click("Redo")
  expect(pixel.getAttribute("aria-pressed")).toBe("true")
  expect(screen.getByText("33")).toBeTruthy()
  expect(screen.getByText("Check dark mode")).toBeTruthy()
})

it("filters hooks after typing and supports an empty result", async () => {
  render(<HookShowcase hooks={["use-toggle", "use-counter"]} />)
  const search = screen.getByLabelText("Search hooks")
  fireEvent.change(search, { target: { value: "xyz" } })
  expect(await screen.findByText("No matching hooks.")).toBeTruthy()
  fireEvent.change(search, { target: { value: "Counter" } })
  expect(await screen.findByText("use-counter")).toBeTruthy()
  expect(screen.queryByText("use-toggle")).toBeNull()
})
