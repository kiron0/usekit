import type { MetadataRoute } from "next"

import { siteConfig } from "@/config/site"
import { getDocs } from "@/lib/docs"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url

  const docsEntries = getDocs().map(({ doc }) => ({
    url: new URL(doc.slug, baseUrl).toString(),
    lastModified: new Date(),
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    ...docsEntries,
  ]
}
