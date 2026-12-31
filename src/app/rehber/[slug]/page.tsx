import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight, ChevronDown, PenLine, ShieldCheck } from "lucide-react"
import { ArticleBody } from "@/components/guide/article-body"
import { ArticleCard, ArticleMeta } from "@/components/guide/article-card"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { CtaBand } from "@/components/sections/cta-band"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Icon } from "@/components/ui/icon"
import { JsonLd } from "@/components/ui/json-ld"
import { articles, categoryOf, guidePage as g, sortedArticles, type Block } from "@/content/guide"
import { products } from "@/content/products"
import { site, whatsappUrl } from "@/content/site"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

const find = (slug: string) => articles.find((a) => a.slug === slug)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = find((await params).slug)
  if (!a) return {}
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/rehber/${a.slug}` },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.description,
      url: `/rehber/${a.slug}`,
      publishedTime: a.published,
      modifiedTime: a.updated,
      images: [{ url: a.image }],
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const a = find((await params).slug)
  if (!a) notFound()
  const category = categoryOf(a.category)!
  const service = products.find((p) => p.slug === a.service)
  const toc = a.body.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2")
  // Yazı ortası çağrı kutusu: üçüncü ara başlıktan hemen önce
  const h2Indexes = a.body.flatMap((b, i) => (b.type === "h2" ? [i] : []))
  const midIndex = (h2Indexes[2] ?? h2Indexes[h2Indexes.length - 1]) - 1
  const related = [
    ...sortedArticles.filter((x) => x.slug !== a.slug && x.category === a.category),
    ...sortedArticles.filter((x) => x.slug !== a.slug && x.category !== a.category),
  ].slice(0, 3)
  const url = `${site.url}/rehber/${a.slug}`

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.description,
          image: `${site.url}${a.image}`,
          datePublished: a.published,
          dateModified: a.updated,
          author: { "@type": "Organization", name: g.author, url: site.url },
          publisher: { "@id": `${site.url}/#agency` },
          mainEntityOfPage: url,
          inLanguage: "tr-TR",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: a.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      {/* Başlık */}
      <section
        aria-labelledby="yazi-baslik"
        className="hero relative isolate overflow-hidden bg-surface"
      >
        <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
        <Container className="pt-10 sm:pt-14">
          <Breadcrumbs
            items={[
              { label: "Sigorta rehberi", href: "/rehber" },
              { label: category.label, href: `/rehber/kategori/${category.slug}` },
              { label: a.title, href: `/rehber/${a.slug}` },
            ]}
          />
          <div className="mt-10 max-w-4xl">
            <Link
              href={`/rehber/kategori/${category.slug}`}
              className="inline-flex items-center rounded-full bg-sky-wash px-3.5 py-1.5 text-sm font-semibold text-brand-strong hover:bg-brand hover:text-white"
            >
              {category.label}
            </Link>
            <h1
              id="yazi-baslik"
              className="mt-5 text-[clamp(2.25rem,1.4rem+3.4vw,4rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-ink"
            >
              {a.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lead text-muted">{a.lead}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
              <ArticleMeta article={a} />
              <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                <PenLine aria-hidden className="size-4" />
                {g.author}
              </span>
            </div>
          </div>
          <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-[2rem] bg-stone sm:aspect-[21/9]">
            <Image
              src={a.image}
              alt=""
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1280px) 76rem, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      {/* Gövde + yan sütun */}
      <section className="bg-surface pt-14 pb-section lg:pt-20">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18.5rem] lg:gap-16">
          <article aria-labelledby="yazi-baslik" className="max-w-[46rem]">
            {/* Mobilde içindekiler */}
            <details className="mb-10 rounded-[1.25rem] bg-paper ring-1 ring-line ring-inset lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between p-5 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {g.tocTitle}
                <ChevronDown aria-hidden className="size-5 text-muted" />
              </summary>
              <Toc items={toc} className="px-5 pb-5" />
            </details>

            <ArticleBody
              blocks={a.body}
              after={{
                index: midIndex,
                node: (
                  <div className="my-10 flex flex-col gap-5 rounded-[1.5rem] bg-ink p-7 text-white sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xl font-semibold tracking-tight text-white">
                        {g.midCta.title}
                      </p>
                      <p className="mt-1 text-base text-white/70">{g.midCta.text}</p>
                    </div>
                    <Button
                      href={whatsappUrl(
                        `Merhaba, "${a.title}" yazınızı okudum, teklif almak istiyorum.`,
                      )}
                      variant="whatsapp"
                      className="shrink-0"
                    >
                      WhatsApp&apos;tan yazın
                    </Button>
                  </div>
                ),
              }}
            />

            {/* SSS */}
            <h2 className="mt-16 text-[clamp(1.5rem,1.25rem+0.9vw,2rem)] font-semibold tracking-tight text-ink">
              {g.faqTitle}
            </h2>
            <div className="mt-6 space-y-3">
              {a.faq.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-[1.25rem] bg-paper ring-1 ring-line ring-inset"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-5 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown
                      aria-hidden
                      className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="-mt-1 px-5 pb-5 text-muted">{f.a}</p>
                </details>
              ))}
            </div>

            <p className="mt-12 flex gap-3 rounded-[1.25rem] border border-line p-5 text-sm leading-relaxed text-muted">
              <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-brand" />
              {g.disclaimer}
            </p>
          </article>

          {/* Yan sütun */}
          <aside aria-label="Yazı araçları" className="hidden lg:block">
            <div className="sticky top-28 space-y-5">
              <nav
                aria-label={g.tocTitle}
                className="rounded-[1.25rem] bg-paper p-6 ring-1 ring-line ring-inset"
              >
                <p className="text-sm font-semibold text-ink">{g.tocTitle}</p>
                <Toc items={toc} className="mt-4" />
              </nav>
              {service && (
                <Link
                  href={`/hizmetler/${service.slug}`}
                  className="group block rounded-[1.25rem] bg-ink p-6 text-white transition-transform hover:-translate-y-0.5"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-brand to-sky">
                    <Icon name={service.icon} className="size-5" />
                  </span>
                  <span className="mt-5 block text-lg leading-snug font-semibold">
                    {service.short}
                  </span>
                  <span className="mt-1 block text-sm text-white/70">{service.tagline}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-200">
                    Hizmeti incele
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </Link>
              )}
            </div>
          </aside>
        </Container>
      </section>

      {/* İlgili yazılar */}
      {related.length > 0 && (
        <section aria-labelledby="ilgili-baslik" className="bg-paper py-section">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <h2 id="ilgili-baslik" className="text-h2 font-semibold">
                {g.relatedTitle}
              </h2>
              <Link
                href="/rehber"
                className="group hidden items-center gap-1.5 font-semibold text-brand sm:inline-flex"
              >
                Tüm rehber yazıları
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <ArticleCard article={r} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBand />
    </>
  )
}

function Toc({ items, className }: { items: { text: string; id?: string }[]; className?: string }) {
  return (
    <ol className={`space-y-1 ${className ?? ""}`}>
      {items.map((t, i) => (
        <li key={t.id ?? i}>
          <a
            href={`#${t.id}`}
            className="flex gap-3 rounded-lg py-1.5 text-[0.9375rem] leading-snug text-muted transition-colors hover:text-brand"
          >
            <span className="w-5 shrink-0 font-semibold text-ink/40 tabular-nums">{i + 1}</span>
            {t.text}
          </a>
        </li>
      ))}
    </ol>
  )
}
