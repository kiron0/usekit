import { docsConfig } from "@/config/docs"
import { DocsNav } from "@/components/docs-nav"

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto w-full max-w-[2000px] flex-1 items-start px-2 lg:grid lg:grid-cols-[18rem_minmax(0,1fr)]">
      <aside className="sticky top-[calc(var(--header-height)+0.6rem)] hidden h-[calc(100svh-10rem)] lg:block">
        <div className="absolute top-12 right-2 bottom-0 w-px bg-linear-to-b from-transparent via-border via-20% to-transparent" />
        <div className="no-scrollbar h-full overflow-y-auto overscroll-contain pt-12 pr-6 pb-10 pl-4">
          <DocsNav config={docsConfig} />
        </div>
      </aside>
      {children}
    </div>
  )
}
