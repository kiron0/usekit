import { Blob } from "node:buffer"
import { fireEvent, render, screen } from "@testing-library/react"
import { Provider } from "jotai"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import { getDocs } from "@/lib/docs"
import { Mdx } from "@/components/mdx-components"

beforeEach(() => {
  // Shiki loads its WASM through Blob.stream(), which jsdom does not implement.
  vi.stubGlobal("Blob", Blob)
})

afterEach(() => {
  localStorage.clear()
  vi.unstubAllGlobals()
})

it("copies the selected command and preserves the choice across manual installation", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { body } = getDocs().find(
    ({ doc }) => doc.slug === "/docs/installation"
  )!
  render(<Provider>{await Mdx({ source: body })}</Provider>)
  const select = (name: string) =>
    fireEvent.mouseDown(screen.getByRole("tab", { name }), { button: 0 })

  for (const [manager, prefix] of [
    ["pnpm", "pnpm dlx"],
    ["npm", "npx"],
    ["yarn", "yarn dlx"],
    ["bun", "bunx --bun"],
  ]) {
    select(manager)
    const command = prefix + " uselab@latest add use-counter"
    expect(screen.getByText(command)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Copy command" }))
    expect(await screen.findByText("Copied")).toBeTruthy()
    expect(writeText).toHaveBeenLastCalledWith(command)
  }
  select("Manual")
  expect(screen.queryByRole("tab", { name: "bun" })).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: "Expand" }))
  expect(screen.getByRole("button", { name: "Collapse" })).toBeTruthy()
  select("Command")
  expect(screen.getByRole("tab", { name: "bun", selected: true })).toBeTruthy()
})

it("labels mobile cells with the headers from their own table", async () => {
  const source = [
    "| Name | **Type** |",
    "| --- | --- |",
    "| key | `string \\| null` |",
    "| count | number |",
    "",
    "| Name | Description |",
    "| --- | --- |",
    "| key | Storage key |",
  ].join("\n")
  const { container } = render(await Mdx({ source }))
  const cells = Array.from(container.querySelectorAll("td"))
  expect(cells.map((cell) => cell.dataset.label)).toEqual([
    "Name",
    "Type",
    "Name",
    "Type",
    "Name",
    "Description",
  ])
  expect(cells[1].textContent).toBe("string | null")
})

it("highlights the specified lines while leaving inline code and short snippets unnumbered", async () => {
  const source = [
    "Use `count` here.",
    "",
    "```tsx",
    "const short = 1",
    "```",
    "",
    "```tsx {2,4}",
    "const a = 1",
    "const b = 2",
    "const c = 3",
    "const d = 4",
    "const count = a + b + c + d",
    "```",
  ].join("\n")
  const { container } = render(await Mdx({ source }))
  expect(container.querySelectorAll("[data-line-numbers]")).toHaveLength(1)
  expect(
    Array.from(
      container.querySelectorAll("[data-highlighted-line]"),
      (line) => line.textContent
    )
  ).toEqual(["const b = 2", "const d = 4"])
  const token = container.querySelector<HTMLElement>("[data-line] span")
  expect(token?.style.getPropertyValue("--shiki-light")).toBeTruthy()
  expect(token?.style.getPropertyValue("--shiki-dark")).toBeTruthy()
})
