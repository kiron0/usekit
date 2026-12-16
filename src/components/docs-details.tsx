"use client"

import * as React from "react"
import Link from "next/link"
import { ChevronRightIcon, ExternalLinkIcon } from "lucide-react"
import Balancer from "react-wrap-balancer"

import { Doc } from "@/lib/docs"
import { TableOfContents } from "@/lib/toc"
import { cn } from "@/lib/utils"
import { badgeVariants } from "@/components/ui/badge"
import { Contribute } from "@/components/contribute"
import { DocGridPattern } from "@/components/doc-grid-pattern"
import { Loading } from "@/components/loading"
import { DocsPager } from "@/components/pager"
import { ScrambleText } from "@/components/scramble-text"
import { ScrollToTop } from "@/components/scroll-to-top"
import { DashboardTableOfContents } from "@/components/toc"

interface DocsDetailsProps {
  children: React.ReactNode
  doc: Doc
  toc: TableOfContents
}

export function DocsDetails({ doc, toc, children }: DocsDetailsProps) {
  return (
    <React.Suspense fallback={<Loading />}>
      <DocGridPattern />
      <main className="relative py-6 lg:gap-10 lg:py-8 xl:grid xl:grid-cols-[1fr_300px]">
        <div className="mx-auto w-full max-w-3xl min-w-0">
          <div className="mb-4 flex items-center space-x-1 text-sm leading-none text-muted-foreground">
            <div className="truncate">Docs</div>
            <ChevronRightIcon className="size-3.5" />
            <div className="text-foreground">{doc.title}</div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between space-x-2">
              <ScrambleText
                text={doc.title}
                className={cn(
                  "h-10 w-fit scroll-m-20 text-2xl font-bold tracking-tight md:text-3xl"
                )}
              />
              <DocsPager doc={doc} variant="secondary" />
            </div>
            {doc.description && (
              <p className="text-base text-muted-foreground">
                <Balancer>{doc.description}</Balancer>
              </p>
            )}
          </div>
          {doc.links ? (
            <div className="flex items-center space-x-2 pt-4">
              {Object.entries(doc.links).map(([k, v]) => (
                <Link
                  key={k}
                  href={v}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    badgeVariants({ variant: "secondary" }),
                    "gap-1"
                  )}
                >
                  {k}
                  <ExternalLinkIcon className="size-3" />
                </Link>
              ))}
            </div>
          ) : null}
          <div className="pt-8 pb-12">{children}</div>
          <DocsPager doc={doc} />
        </div>
        <div className="hidden text-sm xl:block">
          <div className="sticky top-20 -mt-6 h-[calc(100vh-3.5rem)] pt-4">
            <div className="no-scrollbar h-full space-y-4 overflow-auto pb-10">
              {doc.toc && <DashboardTableOfContents toc={toc} />}
              {doc.slug.includes("/docs/hooks/") && (
                <Contribute slug={doc.slug} />
              )}
            </div>
          </div>
        </div>
        <ScrollToTop />
      </main>
    </React.Suspense>
  )
}
