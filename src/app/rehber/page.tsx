import type { Metadata } from "next"
import { GuideListing } from "@/components/guide/guide-listing"
import { guidePage, sortedArticles } from "@/content/guide"

export const metadata: Metadata = {
  title: guidePage.metaTitle,
  description: guidePage.description,
  alternates: { canonical: "/rehber" },
}

export default function GuidePage() {
  return (
    <GuideListing
      title={guidePage.title}
      lead={guidePage.lead}
      crumbs={[{ label: "Sigorta rehberi", href: "/rehber" }]}
      active={null}
      articles={sortedArticles}
    />
  )
}
