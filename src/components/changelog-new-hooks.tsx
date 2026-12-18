"use client"

import * as React from "react"

import { docsConfig } from "@/config/docs"
import { HookCard } from "@/components/hook-card"
import { HookCatalog } from "@/components/hook-catalog"

export function ChangelogNewHooks() {
  const catalog = React.useContext(HookCatalog)
  const allDocsMap = new Map(catalog.map((doc) => [doc.title, doc]))
  const newHooks = docsConfig.sidebarNav
    .filter((group) => group.title === "Hooks" || group.title === "Game Hooks")
    .flatMap((group) => group.items ?? [])
    .filter((item) => item.label === "New" && item.title.startsWith("use"))
    .map((item) => {
      const doc = allDocsMap.get(item.title)

      return {
        id: doc?._id ?? item.href ?? item.title,
        title: item.title,
        description: doc?.description,
        label: item.label,
        href: item.href ?? `/docs/hooks/${item.title}`,
      }
    })

  if (!newHooks.length) return null

  return (
    <div className="mt-2 w-full space-y-6">
      <h2 className="text-[length:1.25em] font-semibold">
        New Hooks ({newHooks.length})
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {newHooks.map((hook) => (
          <HookCard
            key={hook.id}
            title={hook.title}
            description={hook.description}
            label={hook.label}
            href={hook.href}
          />
        ))}
      </div>
    </div>
  )
}
