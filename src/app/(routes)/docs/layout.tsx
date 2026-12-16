import { docsConfig } from "@/config/docs"
import { DocsNav } from "@/components/docs-nav"

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto w-full max-w-[2000px] flex-1 items-start px-2 lg:grid lg:grid-cols-[18rem_minmax(0,1fr)]">
      <aside className="sticky top-[calc(var(--header-height)+0.6rem)] z-30 hidden h-[calc(100svh-10rem)] flex-col overflow-hidden overscroll-none lg:flex">
        <div
          aria-hidden="true"
          className="absolute top-12 right-2 bottom-0 h-full w-px bg-[linear-gradient(to_bottom,transparent,var(--border)_10%,var(--border)_90%,transparent)]"
        />
        <DocsNav config={docsConfig} />
      </aside>
      {children}
    </div>
  )
}
