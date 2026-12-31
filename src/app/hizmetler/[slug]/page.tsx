import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleCheck,
  Clock,
  PhoneCall,
  Plus,
  ShieldCheck,
  UserCheck,
} from "lucide-react"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Reveal } from "@/components/motion/reveal"
import { ArticleCard } from "@/components/guide/article-card"
import { ProductCard } from "@/components/sections/products"
import { Quote } from "@/components/sections/quote"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Icon } from "@/components/ui/icon"
import { JsonLd } from "@/components/ui/json-ld"
import { sortedArticles } from "@/content/guide"
import { products, serviceGroups } from "@/content/products"
import { serviceDetail as d, services } from "@/content/services"
import { contact, site, whatsappUrl } from "@/content/site"
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

function load(slug: string) {
  const product = products.find((p) => p.slug === slug)
  const content = services[slug]
  if (!product || !content) return null
  return { product, content }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = load((await params).slug)
  if (!data) return {}
  const { product, content } = data
  return {
    title: content.title,
    description: content.metaDescription,
    alternates: { canonical: `/hizmetler/${product.slug}` },
    openGraph: {
      title: `${content.title} | Ogür Sigorta`,
      description: content.metaDescription,
      url: `/hizmetler/${product.slug}`,
      images: [{ url: product.image.src, alt: product.image.alt }],
    },
  }
}

export default async function ServicePage({ params }: Props) {
  const data = load((await params).slug)
  if (!data) notFound()
  const { product, content } = data
  const group = serviceGroups.find((g) => g.id === product.group)
  const related = [
    ...products.filter((p) => p.group === product.group && p.slug !== product.slug),
    ...products.filter((p) => p.group !== product.group),
  ].slice(0, 3)
  const url = `${site.url}/hizmetler/${product.slug}`
  const guides = sortedArticles.filter((a) => a.service === product.slug).slice(0, 3)

  const subnav = [
    { label: "Teminatlar", href: "#teminatlar" },
    { label: "Kimler için", href: "#kimler-icin" },
    { label: "Sık sorulanlar", href: "#sss" },
  ]

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: content.title,
          serviceType: product.short,
          description: content.metaDescription,
          url,
          areaServed: { "@type": "Country", name: "Türkiye" },
          provider: { "@id": `${site.url}/#agency` },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: content.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      {/* Sayfa başı */}
      <section
        aria-labelledby="sayfa-baslik"
        className="hero relative isolate overflow-hidden bg-surface"
      >
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <div className="hero-blob absolute -top-32 right-[-10%] size-[36rem] rounded-full bg-sky/25 blur-[110px]" />
          <div className="hero-blob hero-blob-2 absolute top-1/3 -left-40 size-[28rem] rounded-full bg-brand/15 blur-[110px]" />
          <div className="hero-dots absolute inset-0" />
        </div>
        <Container className="pt-10 pb-16 sm:pt-14 lg:pb-24">
          <Breadcrumbs
            items={[
              { label: "Hizmetlerimiz", href: "/hizmetler" },
              { label: product.title, href: `/hizmetler/${product.slug}` },
            ]}
          />
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div>
              <p className="inline-flex animate-fade-up items-center gap-2.5 rounded-full bg-white/80 py-1.5 pr-4 pl-1.5 text-sm font-medium text-ink-soft shadow-sm ring-1 ring-line backdrop-blur">
                <span className="grid size-6 place-items-center rounded-full bg-gradient-to-br from-brand to-sky text-white">
                  <Icon name={product.icon} className="size-3.5" />
                </span>
                {group?.label}
              </p>
              <h1
                id="sayfa-baslik"
                className="mt-6 animate-fade-up text-[clamp(2.5rem,1.4rem+4vw,4.75rem)] leading-[1] font-semibold tracking-[-0.045em] text-ink"
                style={{ animationDelay: "0.08s" }}
              >
                {content.title}
              </h1>
              <p className="mt-6 max-w-xl text-lead text-muted">{content.lead}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#teklif" size="lg">
                  Ücretsiz teklif al
                  <ArrowRight
                    className="size-5 transition-transform group-hover/btn:translate-x-0.5"
                    aria-hidden
                  />
                </Button>
                <Button
                  href={whatsappUrl(
                    `Merhaba, ${product.short.toLocaleLowerCase("tr")} için teklif almak istiyorum.`,
                  )}
                  variant="secondary"
                  size="lg"
                >
                  <WhatsAppIcon className="size-5 text-whatsapp" />
                  WhatsApp&apos;tan yazın
                </Button>
              </div>
              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-[0.9375rem] text-muted">
                {["Ücretsiz danışmanlık", "20 şirketten teklif", "Hasar desteği"].map((f) => (
                  <li key={f} className="inline-flex items-center gap-2">
                    <span className="grid size-5 place-items-center rounded-full bg-sky-wash text-brand">
                      <Check className="size-3" strokeWidth={3} aria-hidden />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="animate-pop relative aspect-[4/3] overflow-hidden rounded-[2.25rem] bg-stone shadow-[0_50px_100px_-40px_rgb(19_34_61/0.5)] ring-1 ring-white/60">
                <Image
                  src={product.image.src}
                  alt={product.image.alt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent"
                />
              </div>
              <div
                className="animate-pop absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white/80 p-4 pr-6 shadow-[0_24px_48px_-20px_rgb(19_34_61/0.35)] ring-1 ring-white/70 backdrop-blur-xl sm:-left-6"
                style={{ animationDelay: "0.3s" }}
              >
                <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-brand to-sky text-white">
                  <ShieldCheck className="size-5" aria-hidden />
                </span>
                <span className="leading-tight">
                  <span className="block font-semibold text-ink">{d.heroCard.title}</span>
                  <span className="block text-sm text-muted">{d.heroCard.text}</span>
                </span>
              </div>
              <a
                href={contact.phone.href}
                className="animate-pop absolute top-4 right-4 hidden items-center gap-2.5 rounded-2xl bg-ink/85 py-2.5 pr-4 pl-2.5 text-white shadow-lg ring-1 ring-white/10 backdrop-blur-xl sm:flex"
                style={{ animationDelay: "0.45s" }}
              >
                <span className="grid size-8 place-items-center rounded-lg bg-white/10">
                  <PhoneCall className="size-4 text-sky-200" aria-hidden />
                </span>
                <span className="text-sm font-semibold">{contact.phone.display}</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Sayfa içi gezinme */}
      <nav
        aria-label="Sayfa bölümleri"
        className="sticky top-[4.5rem] z-30 border-y border-line bg-white/85 backdrop-blur-xl"
      >
        <Container className="flex [scrollbar-width:none] items-center gap-2 overflow-x-auto py-2.5">
          {subnav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-[0.9375rem] font-semibold text-ink-soft transition-colors hover:bg-paper hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </Container>
      </nav>

      {/* Teminatlar (koyu) */}
      <section
        id="teminatlar"
        aria-labelledby="teminat-baslik"
        className="relative isolate scroll-mt-32 overflow-hidden bg-ink py-section text-white"
      >
        <div aria-hidden className="why-grid absolute inset-0 -z-10" />
        <div
          aria-hidden
          className="absolute -top-40 right-1/4 -z-10 h-96 w-[40rem] rounded-full bg-brand/30 blur-[120px]"
        />
        <Container>
          <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <h2 id="teminat-baslik" className="text-h2 font-semibold text-white">
              {d.coveragesTitle}
            </h2>
            <p className="max-w-md text-white/70">{d.coveragesNote}</p>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {content.coverages.map((c, i) => (
              <li key={c.title} className="flex">
                <Reveal delay={(i % 3) * 0.06} className="flex w-full">
                  <div className="group w-full rounded-[1.5rem] bg-white/[0.04] p-7 ring-1 ring-white/10 transition-[transform,background-color,box-shadow] duration-300 ring-inset hover:-translate-y-1 hover:bg-white/[0.07] hover:shadow-[0_0_0_1px_rgb(45_155_240/0.45),0_24px_60px_-24px_rgb(45_155_240/0.45)]">
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-brand to-sky text-white shadow-[0_10px_20px_-10px_rgb(45_155_240/0.8)] transition-transform duration-300 group-hover:-rotate-6">
                        <CircleCheck className="size-5" aria-hidden />
                      </span>
                      <span
                        aria-hidden
                        className="text-sm font-semibold text-white/30 tabular-nums"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-6 text-h3 font-semibold text-white">{c.title}</h3>
                    <p className="mt-2 text-white/70">{c.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Kimler için + süreç */}
      <section
        id="kimler-icin"
        aria-labelledby="kimler-baslik"
        className="scroll-mt-32 bg-surface py-section"
      >
        <Container className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <div className="h-full rounded-[2rem] bg-paper p-8 ring-1 ring-line ring-inset sm:p-10">
              <span className="grid size-12 place-items-center rounded-2xl bg-sky-wash text-brand">
                <UserCheck className="size-6" aria-hidden />
              </span>
              <h2
                id="kimler-baslik"
                className="mt-6 text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-tight font-semibold tracking-tight"
              >
                {d.audienceTitle}
              </h2>
              <ul className="mt-8 space-y-3">
                {content.audience.map((a) => (
                  <li
                    key={a}
                    className="flex items-start gap-4 rounded-2xl bg-white p-4 ring-1 ring-line ring-inset"
                  >
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand text-white">
                      <Check className="size-4" strokeWidth={3} aria-hidden />
                    </span>
                    <span className="text-[1.0625rem] text-ink">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-brand-strong to-ink p-8 text-white sm:p-10">
              <div
                aria-hidden
                className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-sky/30 blur-3xl"
              />
              <span className="grid size-12 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20 ring-inset">
                <Clock className="size-6 text-sky-200" aria-hidden />
              </span>
              <h2 className="mt-6 text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-tight font-semibold tracking-tight">
                {d.stepsTitle}
              </h2>
              <ol className="mt-8 space-y-0">
                {d.steps.map((s, i) => (
                  <li key={s} className="relative flex items-center gap-4 pb-6 last:pb-0">
                    {i < d.steps.length - 1 && (
                      <span
                        aria-hidden
                        className="absolute top-11 bottom-0 left-[1.375rem] w-px bg-white/20"
                      />
                    )}
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-sm font-semibold text-brand">
                      {i + 1}
                    </span>
                    <span className="text-lg font-medium">{s}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-auto pt-10">
                <Button href="#teklif" variant="secondary" size="lg">
                  Teklif almaya başla
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* SSS */}
      <section id="sss" aria-labelledby="sss-baslik" className="scroll-mt-32 bg-paper py-section">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-40 lg:self-start">
            <h2 id="sss-baslik" className="text-h2 font-semibold">
              {d.faqTitle}
            </h2>
            <p className="mt-5 text-lead text-muted">
              Aklınıza takılan başka bir soru varsa bize yazın, birlikte yanıtlayalım.
            </p>
            <Button
              href={whatsappUrl(
                `Merhaba, ${product.short.toLocaleLowerCase("tr")} hakkında bir sorum var.`,
              )}
              variant="secondary"
              className="mt-7"
            >
              <WhatsAppIcon className="size-5 text-whatsapp" />
              Soru sorun
            </Button>
          </Reveal>
          <div className="space-y-3">
            {content.faq.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group rounded-[1.25rem] bg-white ring-1 ring-line transition-shadow ring-inset open:shadow-[0_20px_40px_-28px_rgb(19_34_61/0.45)] open:ring-brand/30"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-6 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper text-ink transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white">
                    <Plus className="size-4" aria-hidden />
                  </span>
                </summary>
                <p className="-mt-1 px-6 pb-6 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <Quote title={d.quoteTitle(product.short)} defaultType={product.short} />

      {/* İlgili rehber yazıları (iç bağlantı) */}
      {guides.length > 0 && (
        <section aria-labelledby="rehber-baslik" className="bg-paper py-section">
          <Container>
            <Reveal className="flex items-end justify-between gap-6">
              <h2 id="rehber-baslik" className="text-h2 font-semibold">
                {product.title} rehberi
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
            </Reveal>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((a) => (
                <li key={a.slug}>
                  <ArticleCard article={a} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* Diğer hizmetler */}
      <section aria-labelledby="diger-baslik" className="bg-surface py-section">
        <Container>
          <Reveal className="flex items-end justify-between gap-6">
            <h2 id="diger-baslik" className="text-h2 font-semibold">
              {d.relatedTitle}
            </h2>
            <Link
              href="/hizmetler"
              className="group hidden items-center gap-1.5 font-semibold text-brand sm:inline-flex"
            >
              Tüm hizmetler
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {related.map((p) => (
              <li key={p.slug} className="flex">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
