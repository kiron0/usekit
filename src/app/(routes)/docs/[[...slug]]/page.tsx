import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { siteConfig } from "@/config/site"
import { getDocs, getHookReturns } from "@/lib/docs"
import { getTableOfContents } from "@/lib/toc"
import { DocsDetails } from "@/components/docs-details"
import { HookCatalog } from "@/components/hook-catalog"
import { Mdx } from "@/components/mdx-components"

import "@/styles/mdx.css"

type DocPageProps = PageProps<"/docs/[[...slug]]">

export const dynamicParams = false

function getDoc(slug: string[] = []) {
  const key = slug.join("/")
  const entry = getDocs().find(({ doc }) => doc.slugAsParams === key)
  if (!entry) notFound()
  return entry
}

export async function generateMetadata({
  params,
}: DocPageProps): Promise<Metadata> {
  const { doc } = getDoc((await params).slug)
  return {
    title: doc.title,
    description: doc.description,
    openGraph: {
      title: doc.title,
      description: doc.description,
      type: "article",
      url: doc.slug,
      images: [
        { url: "/og.png", width: 1200, height: 630, alt: siteConfig.name },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: doc.title,
      description: doc.description,
      images: ["/og.png"],
      creator: siteConfig.links.twitter,
    },
  }
}

export function generateStaticParams() {
  return getDocs().map(({ doc }) => ({
    slug: doc.slugAsParams ? doc.slugAsParams.split("/") : [],
  }))
}

export default async function DocPage({ params }: DocPageProps) {
  const { doc, body } = getDoc((await params).slug)
  const toc = await getTableOfContents(body)
  const details = (
    <DocsDetails doc={doc} toc={toc}>
      <Mdx source={body} />
    </DocsDetails>
  )
  if (doc.slugAsParams !== "hooks" && doc.slugAsParams !== "changelog")
    return details

  const summaries = getDocs()
    .filter(({ doc }) => doc.slugAsParams.startsWith("hooks/"))
    .map(({ doc: { _id, title, description, slugAsParams }, body }) => ({
      _id,
      title,
      description,
      slugAsParams,
      returns: getHookReturns(title, body),
    }))
    .sort((a, b) => a.title.localeCompare(b.title))
  return <HookCatalog value={summaries}>{details}</HookCatalog>
}
