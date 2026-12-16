import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { DocsChart } from "@/components/docs-chart"

it("preserves chart color and style when the other setting changes", () => {
  render(<DocsChart />)
  const chart = screen.getByRole("img")
  const button = (name: string) => screen.getByRole("button", { name })

  fireEvent.click(button("Violet"))
  fireEvent.click(button("Line"))
  expect(button("Violet").getAttribute("aria-pressed")).toBe("true")
  expect(chart.querySelector("polyline")).toBeTruthy()

  fireEvent.click(button("Emerald"))
  expect(button("Line").getAttribute("aria-pressed")).toBe("true")
  fireEvent.click(button("Bars"))
  expect(chart.querySelectorAll("rect")).toHaveLength(7)
  expect(button("Emerald").getAttribute("aria-pressed")).toBe("true")
})
