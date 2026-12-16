"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { useScript } from "registry/hooks/use-script"

declare global {
  interface Window {
    MooTools: {
      build: string
      version: string
    }
  }
}

export default function UseScriptDemo() {
  const script = useScript(
    "https://cdnjs.cloudflare.com/ajax/libs/mootools/1.6.0/mootools-core.js",
    {
      removeOnUnmount: true,
    }
  )

  const mooTools =
    script === "ready" && typeof window !== "undefined"
      ? window.MooTools
      : undefined
  const isReady = !!mooTools

  return (
    <section className="flex flex-col items-center justify-center gap-4">
      <table className="table-auto">
        <thead>
          <tr>
            <th className="border px-4 py-2">Property</th>
            <th className="border px-4 py-2">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border px-4 py-2">Status</td>
            <td className="border px-4 py-2 uppercase">
              <Badge variant="secondary">{script}</Badge>
            </td>
          </tr>
          <tr>
            <td className="border px-4 py-2">Build</td>
            <td className="border px-4 py-2">
              {isReady ? (
                <span>
                  {mooTools.build?.length > 20
                    ? `${mooTools.build.slice(0, 20)}...`
                    : mooTools.build}
                </span>
              ) : (
                <span className="text-red-500">Not Ready</span>
              )}
            </td>
          </tr>
          <tr>
            <td className="border px-4 py-2">Version</td>
            <td className="border px-4 py-2">
              {isReady ? (
                <span>{mooTools.version}</span>
              ) : (
                <span className="text-red-500">Not Ready</span>
              )}
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  )
}
