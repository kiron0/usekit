import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"

import BeforeUnloadDemo from "registry/examples/use-before-unload-demo"
import DebouncedValueDemo from "registry/examples/use-debounced-value-demo"
import ObjectURLDemo from "registry/examples/use-object-url-demo"
import PollingDemo from "registry/examples/use-polling-demo"
import ScrollIntoViewDemo from "registry/examples/use-scroll-into-view-demo"

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

it("filters the projects after a typing pause", () => {
  vi.useFakeTimers()
  render(<DebouncedValueDemo />)
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "docs" } })
  expect(screen.getByRole("status").textContent).toMatch(/Waiting/)
  act(() => {
    vi.advanceTimersByTime(400)
  })
  expect(
    screen.getAllByRole("listitem").map((item) => item.textContent)
  ).toEqual(["Developer docs"])
})

it("starts and pauses the heartbeat", async () => {
  vi.useFakeTimers()
  render(<PollingDemo />)
  fireEvent.click(screen.getByRole("button", { name: "Start polling" }))
  await act(async () => {
    await vi.advanceTimersByTimeAsync(2000)
  })
  fireEvent.click(screen.getByRole("button", { name: "Pause polling" }))
  await act(async () => {
    await vi.advanceTimersByTimeAsync(5000)
  })
  expect(screen.getByText("2 checks")).toBeTruthy()
})

it("clears the unload guard when the draft is saved", () => {
  render(<BeforeUnloadDemo />)
  const leave = () =>
    window.dispatchEvent(new Event("beforeunload", { cancelable: true }))
  fireEvent.change(screen.getByLabelText("Project note"), {
    target: { value: "Review this" },
  })
  expect(leave()).toBe(false)
  fireEvent.click(screen.getByText("Mark as saved"))
  expect(leave()).toBe(true)
})

it("previews and clears the selected image", () => {
  const revoke = vi.fn()
  vi.stubGlobal(
    "URL",
    class extends URL {
      static createObjectURL = () => "blob:test"
      static revokeObjectURL = revoke
    }
  )
  render(<ObjectURLDemo />)
  const file = new File(["image"], "cover.png", { type: "image/png" })
  fireEvent.change(screen.getByLabelText("Cover image"), {
    target: { files: [file] },
  })
  expect(screen.getByRole("img", { name: file.name })).toBeTruthy()
  fireEvent.click(screen.getByText("Remove"))
  expect(screen.queryByRole("img")).toBeNull()
  expect(revoke).toHaveBeenCalledWith("blob:test")
})

it("scrolls to the error inside the demo log", () => {
  render(<ScrollIntoViewDemo />)
  const error = screen.getByText(/Missing link/)
  error.scrollIntoView = vi.fn()
  fireEvent.click(screen.getByText("Jump to error"))
  expect(error.scrollIntoView).toHaveBeenCalledWith({
    behavior: "smooth",
    block: "nearest",
  })
})
