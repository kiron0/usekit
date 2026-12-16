"use client"

import { ChartColumn, ChartLine } from "lucide-react"

import { cn } from "@/lib/utils"
import { useObjectState } from "registry/hooks/use-object-state"

const colors = {
  Blue: "text-blue-600 dark:text-blue-400",
  Violet: "text-violet-600 dark:text-violet-400",
  Emerald: "text-emerald-600 dark:text-emerald-400",
  Neutral: "text-foreground",
}

const downloads = [410, 590, 460, 720, 650, 830, 940]
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

export function DocsChart() {
  const [chart, update] = useObjectState<{
    color: keyof typeof colors
    style: "Bars" | "Line"
  }>({ color: "Blue", style: "Bars" })

  return (
    <div className="overflow-hidden rounded-2xl border text-sm">
      <div className="bg-muted/40 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[14px_14px] p-4 sm:p-9">
        <div className="mx-auto max-w-sm rounded-2xl border bg-card p-5 text-card-foreground shadow-sm">
          <p className="font-medium">Weekly downloads</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight">
            {downloads.reduce((sum, n) => sum + n, 0).toLocaleString("en-US")}
          </p>
          <svg
            viewBox="0 0 350 110"
            className={cn("mt-3 w-full", colors[chart.color])}
            role="img"
            aria-label={`Sample downloads by day: ${downloads.map((n, i) => days[i] + " " + n).join(", ")}`}
          >
            <path
              d="M0 10H350 M0 60H350 M0 110H350"
              className="stroke-border"
              strokeDasharray="4 4"
            />
            {chart.style === "Bars" ? (
              downloads.map((n, i) => (
                <rect
                  key={i}
                  x={i * 50 + 8}
                  y={110 - n / 10}
                  width="34"
                  height={n / 10}
                  rx="5"
                  fill="currentColor"
                />
              ))
            ) : (
              <>
                <polyline
                  points={downloads
                    .map((n, i) => `${i * 50 + 25},${110 - n / 10}`)
                    .join(" ")}
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                />
                {downloads.map((n, i) => (
                  <circle
                    key={i}
                    cx={i * 50 + 25}
                    cy={110 - n / 10}
                    r="5"
                    className="fill-card"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                ))}
              </>
            )}
          </svg>
          <div
            className="mt-2 grid grid-cols-7 text-center text-xs text-muted-foreground"
            aria-hidden="true"
          >
            {days.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t p-3 sm:px-5">
        <div
          className="flex rounded-lg bg-muted p-1"
          role="group"
          aria-label="Chart style"
        >
          {(["Bars", "Line"] as const).map((style) => {
            const Icon = style === "Bars" ? ChartColumn : ChartLine
            return (
              <button
                key={style}
                aria-pressed={chart.style === style}
                onClick={() => update({ style })}
                className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-sm"
              >
                <Icon className="size-4" />
                {style}
              </button>
            )
          })}
        </div>
        <div className="flex" role="group" aria-label="Chart color">
          {(Object.keys(colors) as (keyof typeof colors)[]).map((color) => (
            <button
              key={color}
              aria-label={color}
              aria-pressed={chart.color === color}
              onClick={() => update({ color })}
              className={cn(
                "grid size-8 place-items-center rounded-full aria-pressed:*:ring-1 aria-pressed:*:ring-current aria-pressed:*:ring-offset-2 aria-pressed:*:ring-offset-background",
                colors[color]
              )}
            >
              <span className="size-5 rounded-full bg-current" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
