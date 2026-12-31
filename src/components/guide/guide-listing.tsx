import Link from "next/link"
import { Breadcrumbs, type Crumb } from "@/components/layout/breadcrumbs"
import { CtaBand } from "@/components/sections/cta-band"
import { Reveal } from "@/components/motion/reveal"
import { Container } from "@/components/ui/container"
import { JsonLd } from "@/components/ui/json-ld"
import { site } from "@/content/site"
import { guideCategories, guidePage, type Article } from "@/content/guide"
import { cn } from "@/lib/utils"
import { ArticleCard } from "./article-card"

/**
 * Rehber listesi: başlık, kategori bağlantıları, (yalnız "Tümü"de) öne çıkan
 * yazı ve kart ızgarası. Kategori sayfaları da bunu kullanır.
 */
export function GuideListing({
  title,
  lead,
  crumbs,
  active,
  articles,
}: {
  title: string
  lead: string
  crumbs: Crumb[]
  active: string | null
  articles: Article[]
}) {
  const [featured, ...rest] = active === null ? articles : [undefined, ...articles]

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: title,
          itemListElement: articles.map((a, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${site.url}/rehber/${a.slug}`,
            name: a.title,
          })),
        }}
      />
      <section
        aria-labelledby="sayfa-baslik"
        className="hero relative isolate overflow-hidden bg-surface"
      >
        <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
        <Container className="pt-10 pb-12 sm:pt-14">
          <Breadcrumbs items={crumbs} />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h1
              id="sayfa-baslik"
              className="text-[clamp(2.75rem,1.5rem+4.6vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-ink"
            >
              {title}
            </h1>
            <p className="max-w-xl text-lead text-muted">{lead}</p>
          </div>

          <nav aria-label="Rehber kategorileri" className="mt-12">
            <ul className="-mx-gutter flex [scrollbar-width:none] gap-2 overflow-x-auto px-gutter pb-1">
              {[{ slug: null, label: guidePage.all }, ...guideCategories].map((c) => {
                const on = active === c.slug
                return (
                  <li key={c.slug ?? "tumu"} className="shrink-0">
                    <Link
                      href={c.slug ? `/rehber/kategori/${c.slug}` : "/rehber"}
                      aria-current={on ? "page" : undefined}
                      className={cn(
                        "inline-flex min-h-11 items-center rounded-full px-5 text-[0.9375rem] font-semibold whitespace-nowrap ring-1 transition-colors ring-inset",
                        on
                          ? "bg-ink text-white ring-ink"
                          : "bg-white text-ink-soft ring-line hover:text-ink hover:ring-ink/30",
                      )}
                    >
                      {c.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </Container>
      </section>

      <section aria-label="Rehber yazıları" className="bg-paper py-section">
        <Container>
          {featured && (
            <Reveal className="mb-6">
              <ArticleCard article={featured} featured />
            </Reveal>
          )}
          {rest.length > 0 ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((a, i) =>
                a ? (
                  <li key={a.slug}>
                    <Reveal delay={(i % 3) * 0.06} className="h-full">
                      <ArticleCard article={a} />
                    </Reveal>
                  </li>
                ) : null,
              )}
            </ul>
          ) : (
            !featured && <p className="text-lead text-muted">Bu kategoride henüz yazı yok.</p>
          )}
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
