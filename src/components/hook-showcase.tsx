"use client"

import { useState, type ReactNode } from "react"
import Link from "next/link"
import {
  ArrowUpRight,
  Check,
  Copy,
  Minus,
  Pause,
  Play,
  Plus,
  Redo2,
  RotateCcw,
  Search,
  Undo2,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { useCopyToClipboard } from "registry/hooks/use-copy-to-clipboard"
import { useCounter } from "registry/hooks/use-counter"
import { useDebounceCallback } from "registry/hooks/use-debounce-callback"
import { useHistoryState } from "registry/hooks/use-history-state"
import { useList } from "registry/hooks/use-list"
import { useStep } from "registry/hooks/use-step"
import { useStopwatch } from "registry/hooks/use-stopwatch"
import { useToggle } from "registry/hooks/use-toggle"

function Example({
  title,
  hook,
  children,
}: {
  title: string
  hook: string
  children: ReactNode
}) {
  const slug = hook.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase())
  return (
    <article className="mb-6 flex break-inside-avoid flex-col gap-5 rounded-3xl bg-card p-5 text-sm text-card-foreground shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10">
      <div>
        <h2 className="text-base leading-snug font-medium">{title}</h2>
        <Link
          href={`/docs/hooks/${slug}`}
          className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {hook} <ArrowUpRight className="size-3" />
        </Link>
      </div>
      {children}
    </article>
  )
}

function ReadingGoal() {
  const { count, increment, decrement } = useCounter(32)
  const pages = [20, 36, 24, 45, 15, 26, count]
  return (
    <Example title="Daily reading" hook="useCounter">
      <div className="flex items-center justify-between">
        <Button
          size="icon-sm"
          variant="outline"
          className="rounded-full"
          aria-label="Read one less page"
          disabled={count === 0}
          onClick={decrement}
        >
          <Minus />
        </Button>
        <div className="text-center">
          <output className="block text-5xl font-semibold tracking-tighter tabular-nums">
            {count}
          </output>
          <p className="text-xs text-muted-foreground">Pages today</p>
        </div>
        <Button
          size="icon-sm"
          variant="outline"
          className="rounded-full"
          aria-label="Read one more page"
          onClick={increment}
        >
          <Plus />
        </Button>
      </div>
      <div className="flex h-28 items-end gap-2" aria-hidden="true">
        {pages.map((value, i) => (
          <div
            key={i}
            className="flex h-full flex-1 flex-col justify-end gap-2 text-center text-xs text-muted-foreground"
          >
            <div
              className={cn(
                "rounded-md bg-muted transition-[height] duration-200",
                i === 6 && "bg-primary"
              )}
              style={{ height: `${(value / Math.max(50, count)) * 78}%` }}
            />
            {"MTWTFSS"[i]}
          </div>
        ))}
      </div>
    </Example>
  )
}

function InstallCommand() {
  const [copy, copied] = useCopyToClipboard()
  const [failed, setFailed] = useState(false)
  const command = "npx uselab@latest add use-copy-to-clipboard"
  return (
    <Example title="Install a hook" hook="useCopyToClipboard">
      <pre className="rounded-xl bg-muted p-3 font-mono text-[13px] break-words whitespace-pre-wrap">
        {command}
      </pre>
      <Button
        className="rounded-full"
        onClick={async () => {
          setFailed(false)
          try {
            await copy(command)
          } catch {
            setFailed(true)
          }
        }}
      >
        {copied ? (
          <>
            <Check />
            Copied
          </>
        ) : (
          <>
            <Copy />
            Copy command
          </>
        )}
      </Button>
      {failed && (
        <p role="alert">Select the command above to copy it manually.</p>
      )}
    </Example>
  )
}

function Checklist() {
  const [tasks, { updateAt, push }] = useList([
    { name: "Review the design", done: true },
    { name: "Test keyboard navigation", done: true },
    { name: "Check mobile layouts", done: false },
    { name: "Publish release notes", done: false },
  ])
  return (
    <Example title="Launch checklist" hook="useList">
      <div className="space-y-4">
        {tasks.map(({ name, done }, index) => (
          <label key={index} className="flex cursor-pointer items-center gap-3">
            <Checkbox
              checked={done}
              onCheckedChange={() => updateAt(index, { name, done: !done })}
            />
            <span
              className={cn(
                "wrap-anywhere",
                done && "text-muted-foreground line-through"
              )}
            >
              {name}
            </span>
          </label>
        ))}
      </div>
      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          const form = event.currentTarget
          const name = String(new FormData(form).get("task")).trim()
          if (name) {
            push({ name, done: false })
            form.reset()
          }
        }}
      >
        <Input
          name="task"
          placeholder="Add a task"
          aria-label="New task"
          className="min-w-0 rounded-full shadow-none"
          required
        />
        <Button size="icon" className="rounded-full" aria-label="Add task">
          <Plus />
        </Button>
      </form>
    </Example>
  )
}

function Timer() {
  const timer = useStopwatch()
  return (
    <Example title="Focus session" hook="useStopwatch">
      <div className="relative mx-auto grid size-44 place-items-center">
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="absolute inset-0 size-full -rotate-90 fill-none stroke-3"
        >
          <circle cx="50" cy="50" r="46" className="stroke-muted" />
          <circle
            cx="50"
            cy="50"
            r="46"
            className="stroke-primary transition-[stroke-dashoffset] duration-300"
            pathLength="60"
            strokeDasharray="60"
            strokeDashoffset={60 - timer.currentSeconds}
            strokeLinecap="round"
          />
        </svg>
        <span className="text-3xl font-medium tracking-tight tabular-nums">
          {timer.current.slice(
            timer.currentDays ? 0 : timer.currentHours ? 3 : 6
          )}
        </span>
      </div>
      <div className="flex justify-center gap-2">
        <Button className="w-28 rounded-full" onClick={timer.togglePause}>
          {timer.isPaused ? (
            <>
              <Play />
              Resume
            </>
          ) : (
            <>
              <Pause />
              Pause
            </>
          )}
        </Button>
        <Button
          className="rounded-full"
          variant="secondary"
          size="icon"
          aria-label="Reset timer"
          onClick={timer.reset}
        >
          <RotateCcw />
        </Button>
      </div>
    </Example>
  )
}

function Preference({ name, initial }: { name: string; initial: boolean }) {
  const [enabled, , setEnabled] = useToggle(initial)
  return (
    <label className="flex cursor-pointer items-center justify-between gap-2">
      {name}
      <Switch checked={enabled} onCheckedChange={setEnabled} />
    </label>
  )
}

function Notifications() {
  return (
    <Example title="Notifications" hook="useToggle">
      <Preference name="New comments" initial />
      <Preference name="Product updates" initial={false} />
      <Preference name="Weekly digest" initial />
    </Example>
  )
}

const initialPixels = [
  "01100110",
  "11111111",
  "11111111",
  "01111110",
  "00111100",
  "00011000",
]
  .join("")
  .split("")
  .map((bit) => bit === "1")

function PixelEditor() {
  const { state, set, undo, redo, canUndo, canRedo, clear } =
    useHistoryState(initialPixels)
  return (
    <Example title="Pixel editor" hook="useHistoryState">
      <div className="mx-auto grid w-full max-w-56 grid-cols-8 gap-1">
        {state.map((on, i) => (
          <button
            key={i}
            aria-label={`Pixel ${i + 1}`}
            aria-pressed={on}
            className="aspect-square rounded-sm bg-muted transition-colors hover:bg-muted-foreground/50 aria-pressed:bg-primary aria-pressed:hover:bg-primary/75"
            onClick={() =>
              set(state.map((value, index) => (i === index ? !value : value)))
            }
          />
        ))}
      </div>
      <div className="flex gap-2">
        <Button
          size="icon-sm"
          variant="secondary"
          aria-label="Undo"
          disabled={!canUndo}
          onClick={undo}
        >
          <Undo2 />
        </Button>
        <Button
          size="icon-sm"
          variant="secondary"
          aria-label="Redo"
          disabled={!canRedo}
          onClick={redo}
        >
          <Redo2 />
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="ml-auto rounded-full"
          onClick={clear}
        >
          Reset
        </Button>
      </div>
    </Example>
  )
}

const steps = [
  ["Pick a hook", "Open the catalog and try the example.", "/docs/hooks"],
  [
    "Install the source",
    "Run uselab or copy the file into your app.",
    "/docs/installation",
  ],
  ["Explore the CLI", "Learn how to search, view, and add hooks.", "/docs/cli"],
]

function QuickStart() {
  const [
    step,
    { goToNextStep, goToPrevStep, reset, canGoToNextStep, canGoToPrevStep },
  ] = useStep(steps.length)
  const [name, description, href] = steps[step - 1]
  return (
    <Example title="Getting started" hook="useStep">
      <div className="flex gap-1">
        {steps.map(([title], i) => (
          <span
            key={title}
            className={cn(
              "h-1 flex-1 rounded-full bg-muted transition-colors",
              i < step && "bg-primary"
            )}
          />
        ))}
      </div>
      <div aria-live="polite">
        <Link
          href={href}
          className="inline-flex items-center gap-1 font-medium hover:underline"
        >
          {step}. {name} <ArrowUpRight className="size-3.5" />
        </Link>
        <p className="mt-1 text-muted-foreground">{description}</p>
      </div>
      <div className="flex justify-between">
        <Button
          variant="outline"
          className="rounded-full"
          size="sm"
          disabled={!canGoToPrevStep}
          onClick={goToPrevStep}
        >
          Back
        </Button>
        <Button
          size="sm"
          className="rounded-full"
          onClick={canGoToNextStep ? goToNextStep : reset}
        >
          {canGoToNextStep ? "Next" : "Restart"}
        </Button>
      </div>
    </Example>
  )
}

function HookSearch({ hooks }: { hooks: string[] }) {
  const [query, setQuery] = useState("")
  const search = useDebounceCallback(setQuery, 250)
  const normalizedQuery = query.toLowerCase().replace(/[\s-]/g, "")
  const matches = hooks
    .filter((name) => name.replaceAll("-", "").includes(normalizedQuery))
    .slice(0, 4)
  return (
    <Example title="Find a hook" hook="useDebounceCallback">
      <div className="relative">
        <Search className="absolute top-2.5 left-3 size-4 text-muted-foreground" />
        <Input
          aria-label="Search hooks"
          placeholder="Search hooks..."
          onChange={(e) => search(e.target.value)}
          className="rounded-full pl-9 shadow-none"
        />
      </div>
      <div className="-mx-2 min-h-36" aria-live="polite">
        {matches.map((name) => (
          <Link
            className="flex items-center justify-between gap-2 rounded-lg px-2 py-2 font-mono text-[13px] transition-colors hover:bg-muted"
            key={name}
            href={`/docs/hooks/${name}`}
          >
            {name}
            <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground" />
          </Link>
        ))}
        {!matches.length && (
          <p className="p-2 text-muted-foreground">No matching hooks.</p>
        )}
      </div>
    </Example>
  )
}

export function HookShowcase({ hooks }: { hooks: string[] }) {
  return (
    <section
      aria-label="Interactive hook examples"
      className="flex-1 bg-muted p-4 lg:p-6 dark:bg-background"
    >
      <div className="mx-auto max-w-md gap-6 md:max-w-3xl md:columns-2 lg:max-w-[1600px] lg:columns-3 min-[87.5rem]:columns-4">
        <ReadingGoal />
        <InstallCommand />
        <Checklist />
        <QuickStart />
        <Timer />
        <Notifications />
        <HookSearch hooks={hooks} />
        <PixelEditor />
      </div>
    </section>
  )
}
