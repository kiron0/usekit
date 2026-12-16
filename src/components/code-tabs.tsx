"use client"

import type * as React from "react"

import { useConfig } from "@/hooks/use-config"
import { Tabs } from "@/components/ui/tabs"

export function CodeTabs({ children }: React.ComponentProps<typeof Tabs>) {
  const [config, setConfig] = useConfig()

  return (
    <Tabs
      value={config.installationType || "cli"}
      onValueChange={(value) =>
        setConfig({ ...config, installationType: value as "cli" | "manual" })
      }
      className="relative mt-6 flex w-full flex-col gap-2"
    >
      {children}
    </Tabs>
  )
}
