import * as runtime from "react/jsx-runtime"
import { evaluate } from "@mdx-js/mdx"
import rehypePrettyCode from "rehype-pretty-code"
import rehypeSlug from "rehype-slug"
import remarkGfm from "remark-gfm"
import { visit } from "unist-util-visit"

import type { UnistTree } from "@/types/unist"

import { rehypeComponent } from "./rehype-component"
import { rehypeNpmCommand } from "./rehype-npm-command"

// Shiki replaces the original pre with a figure. Keep the source for copying.
function saveSource() {
  return (tree: UnistTree) => {
    visit(tree, (node) => {
      if (node.tagName !== "pre" || !node.properties) return
      const code = node.children?.[0]
      if (code?.tagName === "code") {
        node.properties.__rawstring__ = code.children?.[0]?.value
      }
    })
  }
}

function restoreSource() {
  return (tree: UnistTree) => {
    visit(tree, (node) => {
      if (node.tagName !== "figure" || !node.properties?.__rawstring__) return
      const pre = node.children?.find((child) => child.tagName === "pre")
      if (!pre?.properties) return
      pre.properties.__rawstring__ = node.properties.__rawstring__
      delete node.properties.__rawstring__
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
      saveSource,
      [
        rehypePrettyCode,
        {
          theme: { light: "github-light", dark: "github-dark" },
          keepBackground: false,
        },
      ],
      restoreSource,
      rehypeNpmCommand,
    ],
  })
  return Content
}
