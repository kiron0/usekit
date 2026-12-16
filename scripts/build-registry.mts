import { execFileSync } from "node:child_process"
import { createHash } from "node:crypto"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { format } from "prettier"
import ts from "typescript"

import { registryItems } from "../registry"
import { hooks } from "../registry/hooks"
import { registrySchema } from "../registry/schema"

const registry = registrySchema.parse({
  name: "useKit",
  homepage: "https://usekit.vercel.app",
  items: hooks,
})

const output = "public/k"
const entries = new Map(registryItems.map((item) => [item.name, item]))

function buildIndex() {
  const parts = [
    '// @ts-nocheck\nimport * as React from "react"\n\nexport const Index: Record<string, any> = {',
  ]
  for (const item of registryItems) {
    const files = item.files?.map(({ path, type, target = "" }) => ({
      path,
      type,
      target,
    }))
    if (!files?.length) throw new Error(`No files for ${item.name}`)
    const demo = entries.get(`${item.name}-demo`)?.files?.[0]
    const modulePath = demo ? demo.path.replace(/\.tsx?$/, "") : files[0].path
    parts.push(`
      "${item.name}": {
        name: "${item.name}",
        type: "${item.type}",
        registryDependencies: ${JSON.stringify(item.registryDependencies)},
        files: ${JSON.stringify(files)},
        component: React.lazy(() => import("${modulePath}")),
        source: "",
      },`)
  }
  return parts.join("") + "\n}\n"
}

async function buildFile(file: { path: string; type: string }) {
  const content = await readFile(file.path, "utf8")
  const result = ts.transpileModule(content, {
    fileName: file.path,
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      jsx: ts.JsxEmit.Preserve,
    },
  })
  for (const diagnostic of result.diagnostics ?? []) {
    if (diagnostic.category === ts.DiagnosticCategory.Error) {
      throw new Error(
        `${file.path}: ${ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n")}`
      )
    }
  }
  const js = await format(result.outputText, {
    parser: "babel",
    semi: false,
    trailingComma: "es5",
  })
  return {
    type: file.type,
    variants: {
      ts: { path: file.path, content },
      js: { path: file.path.replace(/\.ts(x?)$/, ".js$1"), content: js },
    },
  }
}

const downloads = await Promise.all(
  registry.items.map(
    async ({ name, type, title, description, files, ...dependencies }) => ({
      $schema: "https://usekit.vercel.app/schema/registry-item.json",
      name,
      type,
      title,
      description,
      ...dependencies,
      files: await Promise.all((files ?? []).map(buildFile)),
    })
  )
)

const commit =
  process.env.VERCEL_GIT_COMMIT_SHA ||
  execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim()
if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error("Invalid registry commit")

async function writeDownload(file: string, value: unknown) {
  const json = await format(JSON.stringify(value, null, 2), {
    parser: "json",
    endOfLine: "lf",
  })
  await writeFile(path.join(output, file), json)
  return createHash("sha256").update(json).digest("hex")
}

const names = new Set(downloads.map((item) => item.name))
if (!names.size || names.size !== downloads.length)
  throw new Error("Empty or duplicate hook names")
for (const item of downloads) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.name) || !item.files.length)
    throw new Error("Invalid hook: " + item.name)
  for (const dep of item.registryDependencies ?? []) {
    if (!names.has(dep)) throw new Error("Unknown hook dependency: " + dep)
  }
}

await mkdir(path.join(output, "hooks"), { recursive: true })
await mkdir("__registry__", { recursive: true })
await writeFile("__registry__/index.tsx", buildIndex())
const index = await writeDownload("index.json", {
  $schema: "https://usekit.vercel.app/schema/registry.json",
  name: registry.name,
  homepage: registry.homepage,
  items: hooks.map((item) => ({
    ...item,
    files: item.files?.map(({ type, path }) => ({ type, path })),
  })),
})
const hashes: Record<string, string> = Object.create(null)
for (const item of downloads) {
  hashes[item.name] = await writeDownload("hooks/" + item.name + ".json", item)
}
const checksums = { version: 1, index, hooks: hashes }
const manifest = { ...checksums, commit, issuedAt: Date.now() }
await mkdir("public/registry/v1", { recursive: true })
await writeFile(
  "public/registry/v1/checksums.json",
  JSON.stringify(checksums, null, 2) + "\n"
)
await writeFile(
  "public/registry/v1/manifest.json",
  JSON.stringify(manifest) + "\n"
)
console.log(
  "Generated registry manifest and " + downloads.length + " downloads"
)
