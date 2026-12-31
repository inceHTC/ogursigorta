import type { MetadataRoute } from "next"
import { articles, guideCategories } from "@/content/guide"
import { products } from "@/content/products"
import { site } from "@/content/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: site.updated, changeFrequency: "monthly", priority: 1 },
    {
      url: `${site.url}/hizmetler`,
      lastModified: site.updated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...products.map((p) => ({
      url: `${site.url}/hizmetler/${p.slug}`,
      lastModified: site.updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${site.url}/acentelikler`,
      lastModified: site.updated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site.url}/neden-biz`,
      lastModified: site.updated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { url: `${site.url}/iletisim`, changeFrequency: "yearly", priority: 0.8 },
    {
      url: `${site.url}/rehber`,
      lastModified: site.updated,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...guideCategories.map((c) => ({
      url: `${site.url}/rehber/kategori/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...articles.map((a) => ({
      url: `${site.url}/rehber/${a.slug}`,
      lastModified: a.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${site.url}/kvkk`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/gizlilik`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/cerez-politikasi`, changeFrequency: "yearly", priority: 0.3 },
  ]
}
