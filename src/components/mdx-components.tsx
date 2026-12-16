import Link from "next/link"

import { compileDoc } from "@/lib/mdx"
import { packageCommands } from "@/lib/package-commands"
import { cn } from "@/lib/utils"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Callout } from "@/components/callout"
import { ChangelogNewHooks } from "@/components/changelog-new-hooks"
import { CodeBlockCommand } from "@/components/code-block-command"
import { CodeBlockWrapper } from "@/components/code-block-wrapper"
import { CodeTabs } from "@/components/code-tabs"
import { ComingSoon } from "@/components/coming-soon"
import { ComponentPreview } from "@/components/component-preview"
import { ComponentSource } from "@/components/component-source"
import { CopyButton } from "@/components/copy-button"
import { Development } from "@/components/development"
import { DocsChart } from "@/components/docs-chart"
import { HooksList } from "@/components/hooks-list"

const components = {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertTitle,
  AlertDescription,
  ComponentSource,
  ComponentPreview,
  Development,
  DocsChart,
  HooksList,
  ChangelogNewHooks,
  CodeTabs,
  ComingSoon,
  CodeBlockWrapper: ({ ...props }) => (
    <CodeBlockWrapper className="mt-6 rounded-2xl" {...props} />
  ),
  h1: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      className={cn(
        "mt-[1.25em] scroll-m-24 font-heading text-[length:1.6em] leading-[1.3] font-semibold first:mt-0",
        className
      )}
      {...props}
    />
  ),
  h2: ({
    className,
    children,
    ...props
  }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className={cn(
        "group mt-[1.75em] scroll-m-24 font-heading text-[length:1.25em] leading-[1.4] font-semibold first:mt-0",
        className
      )}
      {...props}
    >
      {children}
      {props.id && (
        <a
          href={`#${props.id}`}
          className="ml-2 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
          aria-label={`Link to ${props.id}`}
        >
          #
        </a>
      )}
    </h2>
  ),
  h3: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className={cn(
        "mt-[1.25em] scroll-m-24 font-heading text-[length:1.125em] leading-[1.45] font-semibold first:mt-0",
        className
      )}
      {...props}
    />
  ),
  h4: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4
      className={cn(
        "mt-[1.25em] scroll-m-24 font-heading leading-[1.5] font-semibold first:mt-0",
        className
      )}
      {...props}
    />
  ),
  h5: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h5
      className={cn(
        "mt-[1.25em] scroll-m-24 text-[length:0.875em] font-medium text-muted-foreground uppercase first:mt-0",
        className
      )}
      {...props}
    />
  ),
  h6: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h6
      className={cn(
        "mt-[1.25em] scroll-m-24 text-[length:0.8125em] font-medium text-muted-foreground uppercase first:mt-0",
        className
      )}
      {...props}
    />
  ),
  a: ({ className, ...props }: React.HTMLAttributes<HTMLAnchorElement>) => (
    <a
      className={cn(
        "font-medium underline decoration-current/30 underline-offset-4 hover:decoration-current",
        className
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className={cn(
        "mt-[1.25em] first:mt-0 [:is(h1,h2,h3,h4,h5,h6)+&]:mt-[1em]",
        className
      )}
      {...props}
    />
  ),
  ul: ({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      className={cn("mt-[1.25em] list-disc ps-[1.5em] first:mt-0", className)}
      {...props}
    />
  ),
  ol: ({ className, ...props }: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      className={cn(
        "mt-[1.25em] list-decimal ps-[1.5em] first:mt-0",
        className
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <li className={cn("mt-[0.5em] ps-[0.4em]", className)} {...props} />
  ),
  strong: (props: React.ComponentProps<"strong">) => (
    <strong className="font-semibold" {...props} />
  ),
  blockquote: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <blockquote
      className={cn("mt-[1.25em] border-s-2 ps-[1em]", className)}
      {...props}
    />
  ),
  img: ({
    className,
    alt,
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={cn("rounded-xl border select-none", className)}
      alt={alt}
      draggable={false}
      {...props}
    />
  ),
  hr: ({ ...props }: React.HTMLAttributes<HTMLHRElement>) => (
    <hr className="my-4 md:my-8" {...props} />
  ),
  table: ({ className, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="my-6 w-full md:overflow-auto">
      <table
        className={cn(
          "mdx-table relative w-full text-sm leading-[1.5] wrap-anywhere tabular-nums",
          className
        )}
        {...props}
      />
    </div>
  ),
  tr: ({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr className={cn("border-b", className)} {...props} />
  ),
  th: ({ className, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th
      className={cn(
        "px-2 py-2 text-start align-bottom font-medium wrap-normal first:ps-0 last:pe-0 [&[align=center]]:text-center [&[align=right]]:text-right",
        className
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      className={cn(
        "text-start align-top md:max-w-72 md:px-2 md:py-3 md:first:ps-0 md:first:wrap-normal md:last:pe-0 md:[&[align=center]]:text-center md:[&[align=right]]:text-right",
        className
      )}
      {...props}
    />
  ),
  pre: ({
    className,
    __rawstring__,
    ...props
  }: React.HTMLAttributes<HTMLPreElement> & { __rawstring__?: string }) => {
    const commands = __rawstring__ && packageCommands(__rawstring__.trimEnd())
    if (commands) return <CodeBlockCommand commands={commands} />

    return (
      <>
        <pre
          className={cn(
            "no-scrollbar max-h-[650px] min-w-0 overflow-auto overscroll-x-contain px-4 py-3.5 outline-none has-[[data-highlighted-line]]:px-0 has-[[data-line-numbers]]:px-0",
            className
          )}
          {...props}
        />
        {__rawstring__ && (
          <CopyButton
            value={__rawstring__}
            className="absolute top-3 right-2 bg-code text-code-foreground"
          />
        )}
      </>
    )
  },
  code: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <code
      className={cn(
        "font-mono",
        !("data-language" in props) &&
          "rounded-[0.35em] bg-muted px-[0.3em] py-[0.125em] text-[length:0.85em]",
        className
      )}
      {...props}
    />
  ),
  Callout,
  Step: ({ className, ...props }: React.ComponentProps<"h3">) => (
    <h3
      className={cn("scroll-m-24 text-[length:1em] font-medium", className)}
      {...props}
    />
  ),
  Steps: ({ ...props }) => (
    <div
      className="steps mt-6 [counter-reset:step] md:ml-4 md:border-l md:pl-8"
      {...props}
    />
  ),
  Tabs: ({ className, ...props }: React.ComponentProps<typeof Tabs>) => (
    <Tabs
      className={cn("relative mt-6 flex w-full flex-col gap-2", className)}
      {...props}
    />
  ),
  TabsList: ({
    className,
    ...props
  }: React.ComponentProps<typeof TabsList>) => (
    <TabsList
      className={cn(
        "w-fit justify-start gap-6 rounded-none bg-transparent px-0 py-[3px]",
        className
      )}
      {...props}
    />
  ),
  TabsTrigger: ({
    className,
    children,
    ...props
  }: React.ComponentProps<typeof TabsTrigger>) => (
    <TabsTrigger
      className={cn(
        "h-[calc(100%-1px)] rounded-none border-b-2 border-transparent bg-transparent px-0 pb-3 text-[length:1em] text-muted-foreground hover:text-primary data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none",
        className
      )}
      {...props}
    >
      {props.value === "cli" && children === "CLI" ? "Command" : children}
    </TabsTrigger>
  ),
  TabsContent: ({
    className,
    ...props
  }: React.ComponentProps<typeof TabsContent>) => (
    <TabsContent
      className={cn(
        "relative mt-0 min-w-0 [&>figure:first-child]:mt-0",
        className
      )}
      {...props}
    />
  ),
  Link: ({ className, ...props }: React.ComponentProps<typeof Link>) => (
    <Link
      className={cn(
        "font-medium underline decoration-current/30 underline-offset-4 hover:decoration-current",
        className
      )}
      {...props}
    />
  ),
  LinkedCard: ({ className, ...props }: React.ComponentProps<typeof Link>) => (
    <Link
      className={cn(
        "flex w-full flex-col items-center rounded-xl border bg-card p-6 text-card-foreground shadow transition-colors hover:bg-muted/50 sm:p-10",
        className
      )}
      {...props}
    />
  ),
}

export async function Mdx({ source }: { source: string }) {
  const Content = await compileDoc(source)
  return (
    <div className="mdx min-w-0 flex-1 pb-16 text-[length:1em] leading-[1.75] wrap-break-word sm:pb-0">
      <Content components={components} />
    </div>
  )
}
