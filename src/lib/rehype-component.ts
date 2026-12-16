import { readFileSync } from "node:fs"
import path from "node:path"
import { u } from "unist-builder"
import { visit } from "unist-util-visit"

import type { UnistTree } from "@/types/unist"

import { registryItems } from "../../registry"

const files = new Map(registryItems.map((item) => [item.name, item.files]))

export function rehypeComponent() {
  return (tree: UnistTree) => {
    visit(tree, (node) => {
      if (node.name !== "ComponentSource" && node.name !== "ComponentPreview")
        return
      const attribute = (key: string) =>
        node.attributes?.find((attr) => attr.name === key)?.value
      const name = String(attribute("name"))
      const fileName = attribute("fileName")
      const candidates = files.get(name)
      const src =
        attribute("src") ??
        (fileName
          ? candidates?.find((file) => path.parse(file.path).name === fileName)
              ?.path
          : candidates?.[0]?.path)
      if (typeof src !== "string")
        throw new Error(`Missing registry source for ${name}`)

      if (!src.startsWith("registry/") || src.split("/").includes("..")) {
        throw new Error(`Invalid registry path: ${src}`)
      }
      const source = readFileSync(
        path.join(process.cwd(), "registry", src.slice("registry/".length)),
        "utf8"
      )
        .replaceAll("registry/hooks/", "@/hooks/")
        .replaceAll("export default", "export")

      if (node.name === "ComponentPreview") {
        node.attributes?.push({
          type: "mdxJsxAttribute",
          name: "codeString",
          value: source,
        })
      }

      node.children?.push(
        u("element", {
          tagName: "pre",
          properties: {},
          children: [
            u("element", {
              tagName: "code",
              properties: { className: ["language-tsx"] },
              children: [u("text", source)],
            }),
          ],
        })
      )
    })
  }
}
