import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it, vi } from "vitest"

import { Calendar } from "@/components/ui/calendar"

it("navigates months and selects dates in the calendar", () => {
  const select = vi.fn()
  render(
    <Calendar
      defaultMonth={new Date(2026, 0, 1)}
      mode="single"
      onSelect={select}
    />
  )
  fireEvent.click(screen.getByRole("button", { name: /next month/i }))
  expect(screen.getByText("February 2026")).toBeTruthy()
  fireEvent.click(screen.getByText("15"))
  expect(select.mock.calls[0][0]).toEqual(new Date(2026, 1, 15))
})
