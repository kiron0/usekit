import * as runtime from "react/jsx-runtime"
import { evaluate } from "@mdx-js/mdx"
import type { Element, ElementContent, Root } from "hast"
import rehypePrettyCode from "rehype-pretty-code"
import rehypeSlug from "rehype-slug"
import remarkGfm from "remark-gfm"
import { unified, type Transformer } from "unified"
import { visit } from "unist-util-visit"

import type { UnistTree } from "@/types/unist"

import { rehypeComponent } from "./rehype-component"

// Shiki transforms each pre in place. Group them so previews use their own
// palette without shipping four sets of token colors to the browser.
function highlightCode(): Transformer<Root> {
  const prose = unified().use(rehypePrettyCode, {
    theme: { light: "github-light-default", dark: "vesper" },
    keepBackground: false,
  })
  const preview = unified().use(rehypePrettyCode, {
    theme: { light: "github-light", dark: "github-dark" },
    keepBackground: false,
  })
  return async (tree, file) => {
    const examples: Root = { type: "root", children: [] }
    const snippets: Root = { type: "root", children: [] }
    visit(tree, "element", (node, _, parent) => {
      if (node.tagName !== "pre") return
      const code = node.children[0]
      if (code?.type !== "element" || code.tagName !== "code") return
      const text = code.children[0]
      if (text?.type !== "text") return
      node.properties.__rawstring__ = text.value
      const isPreview =
        parent && "name" in parent && parent.name === "ComponentPreview"
      const group = isPreview ? examples : snippets
      group.children.push(node)
    })
    await Promise.all([
      snippets.children.length && prose.run(snippets, file),
      examples.children.length && preview.run(examples, file),
    ])
  }
}

function restoreSource() {
  return (tree: UnistTree) => {
    visit(tree, (node) => {
      if (node.tagName !== "figure" || !node.properties?.__rawstring__) return
      const pre = node.children?.find((child) => child.tagName === "pre")
      if (!pre?.properties) return
      pre.properties.__rawstring__ = node.properties.__rawstring__
      delete pre.properties.style
      const code = pre.children?.[0]
      if (
        code?.properties &&
        node.properties.__rawstring__.trimEnd().split("\n").length > 4
      ) {
        code.properties["data-line-numbers"] = ""
      }
      delete node.properties.__rawstring__
    })
  }
}

function textOf(node: ElementContent): string {
  if (node.type === "text") return node.value
  if (node.type === "element") return node.children.map(textOf).join("")
  return ""
}

function labelTableCells() {
  return (tree: Root) => {
    visit(tree, "element", (table: Element) => {
      if (table.tagName !== "table") return
      const labels: string[] = []
      visit(table, "element", (cell: Element) => {
        if (cell.tagName === "th") labels.push(textOf(cell).trim())
      })
      if (!labels.length) return
      visit(table, "element", (row: Element) => {
        if (row.tagName !== "tr") return
        row.children
          .filter(
            (cell): cell is Element =>
              cell.type === "element" && cell.tagName === "td"
          )
          .forEach((cell, index) => {
            if (labels[index]) cell.properties["data-label"] = labels[index]
          })
      })
    })
  }
}

// Only evaluate the repository's own MDX files during server rendering.
export async function compileDoc(source: string) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      rehypeComponent,
      labelTableCells,
      highlightCode,
      restoreSource,
    ],
  })
  return Content
}
