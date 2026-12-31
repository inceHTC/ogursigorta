import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { GuideListing } from "@/components/guide/guide-listing"
import { categoryOf, guideCategories, sortedArticles } from "@/content/guide"

type Props = { params: Promise<{ kategori: string }> }

export function generateStaticParams() {
  return guideCategories.map((c) => ({ kategori: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = categoryOf((await params).kategori)
  if (!c) return {}
  return {
    title: `${c.label} rehberi`,
    description: c.description,
    alternates: { canonical: `/rehber/kategori/${c.slug}` },
  }
}

export default async function GuideCategoryPage({ params }: Props) {
  const c = categoryOf((await params).kategori)
  if (!c) notFound()
  return (
    <GuideListing
      title={c.label}
      lead={c.description}
      crumbs={[
        { label: "Sigorta rehberi", href: "/rehber" },
        { label: c.label, href: `/rehber/kategori/${c.slug}` },
      ]}
      active={c.slug}
      articles={sortedArticles.filter((a) => a.category === c.slug)}
    />
  )
}
