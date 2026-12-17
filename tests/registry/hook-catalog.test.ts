import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"

import { hooksExamples } from "../../registry/examples"
import { hooks } from "../../registry/hooks"
import registryItemSchema from "../../registry/schema"

const rootDir = process.cwd()
const importedHookModules = import.meta.glob<Record<string, unknown>>(
  "../../registry/hooks/*.{ts,tsx}",
  {
    eager: true,
  }
)
const hookFiles = fs
  .readdirSync(path.join(rootDir, "registry/hooks"))
  .filter((file) => file.endsWith(".ts") || file.endsWith(".tsx"))

describe("registry hook catalog", () => {
  it("loads every hook module successfully", () => {
    expect(Object.keys(importedHookModules)).toHaveLength(hookFiles.length)

    for (const [modulePath, moduleExports] of Object.entries(
      importedHookModules
    )) {
      expect(modulePath).toContain("/registry/hooks/")
      expect(Object.keys(moduleExports)).not.toHaveLength(0)
    }
  })

  it("keeps every hook source file present and non-empty", () => {
    expect(hookFiles.length).toBeGreaterThanOrEqual(155)
    expect(hooks.map((item) => item.name).sort()).toEqual(
      hookFiles.map((file) => file.replace(/\.tsx?$/, "")).sort()
    )

    for (const file of hookFiles) {
      const content = fs.readFileSync(
        path.join(rootDir, "registry/hooks", file),
        "utf8"
      )

      expect(content.trim().length).toBeGreaterThan(0)
      expect(content).toContain("export")
    }
  })

  it("keeps every registered hook valid and backed by source files and docs", () => {
    for (const item of hooks) {
      expect(registryItemSchema.parse(item)).toBeTruthy()

      for (const file of item.files ?? []) {
        expect(fs.existsSync(path.join(rootDir, file.path))).toBe(true)
      }

      expect(
        fs.existsSync(
          path.join(rootDir, "content/docs/hooks", `${item.name}.mdx`)
        )
      ).toBe(true)
    }
  })

  it("keeps the downloadable variants in sync with registered hooks", () => {
    for (const item of hooks) {
      const download = JSON.parse(
        fs.readFileSync(
          path.join(rootDir, "public/k/hooks", `${item.name}.json`),
          "utf8"
        )
      )
      expect(download.name).toBe(item.name)
      expect(download.files).toHaveLength(item.files?.length ?? 0)
      for (const [index, file] of (item.files ?? []).entries()) {
        const { ts, js } = download.files[index].variants
        expect(ts.path).toBe(file.path)
        expect(ts.content, item.name).toBe(
          fs.readFileSync(path.join(rootDir, file.path), "utf8")
        )
        expect(js.path).toBe(file.path.replace(/\.ts(x?)$/, ".js$1"))
        expect(js.content.trim().length).toBeGreaterThan(0)
      }
    }
  })

  it("keeps every registered example backed by source files", () => {
    for (const item of hooksExamples) {
      expect(registryItemSchema.parse(item)).toBeTruthy()

      for (const file of item.files ?? []) {
        const fullPath = path.join(rootDir, file.path)

        expect(fs.existsSync(fullPath)).toBe(true)
        expect(fs.readFileSync(fullPath, "utf8").trim().length).toBeGreaterThan(
          0
        )
      }
    }
  })
})
