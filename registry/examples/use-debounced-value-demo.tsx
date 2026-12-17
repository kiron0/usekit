"use client"

import * as React from "react"
import { Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import { useDebouncedValue } from "registry/hooks/use-debounced-value"

const projects = [
  "Billing dashboard",
  "Customer portal",
  "Design system",
  "Developer docs",
  "Mobile checkout",
]

export default function UseDebouncedValueDemo() {
  const [query, setQuery] = React.useState("")
  const term = useDebouncedValue(query, 400)
  const matches = projects.filter((project) =>
    project.toLowerCase().includes(term.trim().toLowerCase())
  )
  return (
    <div className="w-full max-w-sm space-y-3">
      <label className="text-sm font-medium" htmlFor="project-search">
        Find a project
      </label>
      <div className="relative">
        <Search
          className="absolute top-2.5 left-3 size-4 text-muted-foreground"
          aria-hidden
        />
        <Input
          id="project-search"
          className="pl-9"
          type="search"
          placeholder="Try “docs”"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <p className="text-xs text-muted-foreground" role="status">
        {query !== term
          ? "Waiting for a pause…"
          : matches.length + " of " + projects.length + " projects"}
      </p>
      <ul className="divide-y rounded-lg border text-sm">
        {matches.map((item) => (
          <li key={item} className="px-3 py-2">
            {item}
          </li>
        ))}
        {!matches.length && <li className="p-3">No matching projects</li>}
      </ul>
    </div>
  )
}
