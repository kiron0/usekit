"use client"

import { Terminal } from "lucide-react"

import type { packageCommands } from "@/lib/package-commands"
import { useConfig } from "@/hooks/use-config"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CopyButton } from "@/components/copy-button"

interface CodeBlockCommandProps {
  commands: NonNullable<ReturnType<typeof packageCommands>>
  copyText?: (command: string) => Promise<void>
}

export function CodeBlockCommand({
  commands,
  copyText,
}: CodeBlockCommandProps) {
  const [config, setConfig] = useConfig()
  const manager = config.packageManager

  return (
    <Tabs
      value={manager}
      onValueChange={(value) =>
        setConfig({ ...config, packageManager: value as keyof typeof commands })
      }
      className="@container min-w-0 bg-code text-sm text-code-foreground"
    >
      <div className="flex items-center gap-1 border-b border-border/50 px-2 py-1 @min-[300px]:gap-2 @min-[300px]:px-3">
        <span className="hidden size-4 shrink-0 place-items-center rounded-[1px] bg-foreground text-code opacity-70 @min-[270px]:grid">
          <Terminal aria-hidden="true" className="size-3" />
        </span>
        <TabsList
          aria-label="Package manager"
          className="no-scrollbar min-w-0 justify-start overflow-x-auto rounded-none bg-transparent p-0"
        >
          {Object.keys(commands).map((key) => (
            <TabsTrigger
              key={key}
              value={key}
              className="h-7 border border-transparent px-1.5 pt-0.5 pb-1 text-foreground/60 hover:text-foreground data-[state=active]:border-input data-[state=active]:shadow-none @min-[300px]:px-2 dark:text-muted-foreground dark:hover:text-foreground dark:data-[state=active]:text-foreground"
            >
              {key}
            </TabsTrigger>
          ))}
        </TabsList>
        <CopyButton
          key={manager}
          value={commands[manager]}
          copyText={copyText}
          aria-label="Copy command"
          className="ml-auto opacity-70 hover:opacity-100"
        />
      </div>
      {Object.entries(commands).map(([key, command]) => (
        <TabsContent key={key} value={key} className="mt-0">
          <pre className="no-scrollbar overflow-x-auto overscroll-x-contain px-4 py-3.5">
            <code
              className="font-mono text-sm leading-none"
              data-language="bash"
            >
              {command}
            </code>
          </pre>
        </TabsContent>
      ))}
    </Tabs>
  )
}
