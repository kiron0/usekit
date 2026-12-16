import { fireEvent, render, screen } from "@testing-library/react"
import { expect, it } from "vitest"

import { hookCategories } from "@/config/hook-categories"
import { getDocs } from "@/lib/docs"
import { HookCatalog } from "@/components/hook-catalog"
import { HooksList } from "@/components/hooks-list"

const hooks = getDocs()
  .map(({ doc }) => doc)
  .filter((doc) => doc.slugAsParams.startsWith("hooks/"))

it("assigns each published hook to one task category", () => {
  expect(hookCategories.flatMap((group) => group.hooks).sort()).toEqual(
    hooks.map((doc) => doc.slugAsParams.slice("hooks/use-".length)).sort()
  )
})

it("combines category and text filters, including recovery across categories", () => {
  render(
    <HookCatalog value={hooks}>
      <HooksList />
    </HookCatalog>
  )
  const search = screen.getByRole("searchbox")
  fireEvent.click(screen.getByRole("button", { name: /State & collections/ }))
  expect(screen.getByText("useCounter")).toBeTruthy()
  expect(screen.queryByText("useFetch")).toBeNull()
  fireEvent.change(search, { target: { value: "use-local-storage" } })
  fireEvent.click(screen.getByText("Search all categories"))
  expect(screen.getByRole("link").getAttribute("href")).toBe(
    "/docs/hooks/use-local-storage"
  )
  fireEvent.change(search, { target: { value: "zzzzzz" } })
  expect(screen.getByText("No matching hooks")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: "Clear search" }))
  fireEvent.click(screen.getByRole("button", { name: /Games/ }))
  expect(window.location.search).toBe("?category=games")
  expect(screen.getByText("useSnakeGame")).toBeTruthy()
  expect(screen.queryByText("useCounter")).toBeNull()
})
