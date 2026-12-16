import Link from "next/link"
import { ExternalLinkIcon } from "lucide-react"

import type { Doc } from "@/lib/docs"
import type { TableOfContents } from "@/lib/toc"
import { badgeVariants } from "@/components/ui/badge"
import { Contribute } from "@/components/contribute"
import { DocsPager } from "@/components/pager"
import { ScrollToTop } from "@/components/scroll-to-top"
import { DashboardTableOfContents } from "@/components/toc"

interface DocsDetailsProps {
  children: React.ReactNode
  doc: Doc
  toc: TableOfContents
}

export function DocsDetails({ doc, toc, children }: DocsDetailsProps) {
  const isCatalog = doc.slugAsParams === "hooks"
  return (
    <div className="flex min-w-0 items-start pb-8">
      <article
        data-catalog={isCatalog || undefined}
        className="mx-auto flex w-full max-w-160 min-w-0 flex-col gap-6 px-4 py-6 text-[1.05rem] sm:text-[15px] md:px-0 lg:py-12 xl:data-catalog:max-w-[62rem] xl:data-catalog:px-6 2xl:data-catalog:max-w-[82rem]"
      >
        <header className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <h1 className="min-w-0 scroll-m-24 text-3xl font-semibold tracking-tight wrap-anywhere">
              {doc.title}
            </h1>
            <DocsPager doc={doc} variant="secondary" />
          </div>
          <p className="text-[1.05rem] text-muted-foreground sm:text-base sm:text-balance md:max-w-[80%]">
            {doc.description}
          </p>
          {doc.links && (
            <div className="flex flex-wrap gap-2 pt-2">
              {Object.entries(doc.links).map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={badgeVariants({ variant: "secondary" })}
                >
                  {label}
                  <ExternalLinkIcon className="size-3" />
                </Link>
              ))}
            </div>
          )}
        </header>
        {children}
        <DocsPager doc={doc} />
      </article>
      {!isCatalog && (
        <aside className="sticky top-[calc(var(--header-height)+1px)] z-30 hidden h-[90svh] w-72 shrink-0 flex-col gap-4 overflow-hidden overscroll-none pt-4 pb-8 xl:flex">
          <div className="no-scrollbar flex min-h-0 scroll-fade flex-col gap-8 overflow-y-auto px-12 text-[0.8rem]">
            {doc.toc && <DashboardTableOfContents toc={toc} />}
            {doc.slug.startsWith("/docs/hooks/") && (
              <Contribute slug={doc.slug} />
            )}
          </div>
        </aside>
      )}
      <ScrollToTop />
    </div>
  )
}
