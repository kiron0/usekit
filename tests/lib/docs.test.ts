import { describe, expect, it } from "vitest"

import { getDocs, getHookReturns } from "@/lib/docs"

import { hooks } from "../../registry/hooks"

describe("documentation catalog", () => {
  it("maps every hook and index page to a unique public route", () => {
    const entries = getDocs()
    const slugs = new Set(entries.map(({ doc }) => doc.slug))
    expect(slugs.size).toBe(entries.length)
    expect(slugs.has("/docs")).toBe(true)
    expect(slugs.has("/docs/hooks")).toBe(true)
    for (const hook of hooks) {
      expect(slugs.has(`/docs/hooks/${hook.name}`), hook.name).toBe(true)
    }
  })

  it.each([
    ["useToggle", "[value, toggle, setValue]"],
    ["useOnlineStatus", "isOnline"],
    ["useEncryption", "{ encrypt, decrypt }"],
    ["useTinyRedux", "{ state, get, set, subscribe }"],
    ["useLockBodyScroll", undefined],
  ])("summarizes %s in the hook catalog", (title, expected) => {
    const { body } = getDocs().find(({ doc }) => doc.title === title)!
    expect(getHookReturns(title, body)).toBe(expected)
  })

  it("uses consistent API headings and table columns across hook pages", () => {
    const columns = ["Name", "Type", "Description"]
    const inputs = [...columns, "Default Value", "Optional"]
    for (const { doc, body } of getDocs()) {
      if (!doc.slugAsParams.startsWith("hooks/")) continue
      const sections = body.split(/^## API Reference$/m)
      expect(sections, doc.slug).toHaveLength(2)
      const api = sections[1].split(/^## /m)[0]
      const groups = api
        .split(/^### Types$/m)[0]
        .split(/^### `.+`$/m)
        .filter((part) => part.trim())
      expect(groups.length, doc.slug).toBeGreaterThan(0)
      for (const group of groups) {
        const parts = group.split(/^#{3,4} (.+)$/m)
        const headings = parts.filter((_, index) => index % 2 === 1)
        expect(headings, doc.slug).toEqual([
          "Parameters",
          ...(headings.includes("Options") ? ["Options"] : []),
          "Return Values",
        ])
        for (const [index, heading] of headings.entries()) {
          const content = parts[2 * index + 2].trim()
          if (
            heading === "Parameters" &&
            content === "This hook does not take any parameters."
          )
            continue
          if (
            heading === "Return Values" &&
            content === "This hook does not return a value."
          )
            continue
          const header = content.split("\n")[0].split("|").slice(1, -1)
          expect(
            header.map((cell) => cell.trim()),
            doc.slug
          ).toEqual(heading === "Return Values" ? columns : inputs)
        }
      }
    }
  })
})
