import { describe, expect, it } from "vitest"

import { getDocs } from "@/lib/docs"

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
})
