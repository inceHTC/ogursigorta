import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { site } from "@/content/site"
import { JsonLd } from "@/components/ui/json-ld"

export type Crumb = { label: string; href: string }

/** Konum yolu + BreadcrumbList yapılandırılmış verisi. Son öğe bulunulan sayfadır. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ label: "Ana sayfa", href: "/" }, ...items]
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: `${site.url}${c.href === "/" ? "" : c.href}`,
          })),
        }}
      />
      <nav aria-label="Sayfa konumu">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          {all.map((c, i) => (
            <li key={c.href} className="inline-flex items-center gap-1.5">
              {i > 0 && <ChevronRight aria-hidden className="size-3.5" />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="font-medium text-ink">
                  {c.label}
                </span>
              ) : (
                <Link href={c.href} className="hover:text-ink hover:underline">
                  {c.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
