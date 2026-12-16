import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import { cache } from "react"
import { parse } from "yaml"
import { z } from "zod"

const docsDir = path.join(process.cwd(), "content/docs")
const frontmatter = z.object({
  title: z.string(),
  description: z.string(),
  links: z.record(z.string(), z.string()).optional(),
  toc: z.boolean().default(true),
})

export type Doc = z.infer<typeof frontmatter> & {
  _id: string
  slug: string
  slugAsParams: string
}

function readDoc(file: string) {
  const source = readFileSync(path.join(docsDir, file), "utf8")
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source)
  if (!match) throw new Error(`Missing frontmatter in ${file}`)

  const slug = "/docs/" + file.replace(/\.mdx$/, "").replace(/(^|\/)index$/, "")
  const doc: Doc = {
    ...frontmatter.parse(parse(match[1])),
    _id: file,
    slug: slug.replace(/\/$/, ""),
    slugAsParams: slug.slice("/docs/".length),
  }
  return { doc, body: source.slice(match[0].length) }
}

// Route parameters only select documents from the checked-in catalog.
export const getDocs = cache(() =>
  readdirSync(docsDir, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => readDoc(file.split(path.sep).join("/")))
)
