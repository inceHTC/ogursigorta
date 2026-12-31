import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, ShieldCheck } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Icon } from "@/components/ui/icon"
import { agenciesPage as page, insurers } from "@/content/insurers"
import { contact, whatsappUrl } from "@/content/site"
import { isPlaceholder, withPlaceholders } from "@/lib/placeholder"

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.description,
  alternates: { canonical: "/acentelikler" },
  openGraph: {
    title: `${page.metaTitle} | Ogür Sigorta`,
    description: page.description,
    url: "/acentelikler",
  },
}

/** Anlaşmalı sigorta şirketleri. Liste src/content/insurers.ts dosyasından gelir. */
export default function AgenciesPage() {
  const count = insurers.filter((i) => !isPlaceholder(i.name)).length

  return (
    <>
      {/* Sayfa başı */}
      <section
        aria-labelledby="sayfa-baslik"
        className="hero relative isolate overflow-hidden bg-surface"
      >
        <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
        <Container className="pt-10 pb-16 sm:pt-14 lg:pb-20">
          <nav aria-label="Sayfa konumu">
            <ol className="flex items-center gap-1.5 text-sm text-muted">
              <li>
                <Link href="/" className="hover:text-ink hover:underline">
                  Ana sayfa
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-3.5" />
              </li>
              <li aria-current="page" className="font-medium text-ink">
                Anlaşmalı şirketler
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="inline-flex animate-fade-up items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink-soft shadow-sm ring-1 ring-line">
                <ShieldCheck className="size-4 text-brand" aria-hidden />
                {count > 0
                  ? `${count} sigorta şirketinin yetkili acentesi`
                  : "Yetkili sigorta acentesi"}
              </p>
              <h1
                id="sayfa-baslik"
                className="mt-6 animate-fade-up text-[clamp(2.75rem,1.5rem+4.6vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-ink"
                style={{ animationDelay: "0.08s" }}
              >
                {page.title}
              </h1>
            </div>
            <p
              className="max-w-xl animate-fade-up text-lead text-muted"
              style={{ animationDelay: "0.16s" }}
            >
              {page.lead}
            </p>
          </div>
        </Container>
      </section>

      {/* Şirketler */}
      <section aria-label="Sigorta şirketleri listesi" className="bg-paper py-section">
        <Container>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {insurers.map((ins, i) => (
              <li key={`${ins.name}-${i}`}>
                <Reveal delay={(i % 4) * 0.05} className="h-full">
                  <div className="group flex h-full min-h-28 flex-col items-center justify-center gap-3 rounded-[1.25rem] bg-surface p-5 text-center ring-1 ring-line transition-[transform,box-shadow] duration-300 ring-inset hover:-translate-y-0.5 hover:shadow-lift sm:min-h-32">
                    {ins.logo ? (
                      <Image
                        src={ins.logo}
                        alt={ins.name}
                        width={420}
                        height={120}
                        className="h-12 w-auto max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-105 sm:h-14"
                      />
                    ) : (
                      <span className="text-[0.9375rem] leading-snug font-semibold text-ink">
                        {withPlaceholders(ins.name)}
                      </span>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Avantajlar */}
      <section aria-labelledby="avantaj-baslik" className="bg-surface py-section">
        <Container>
          <Reveal className="max-w-prose">
            <h2 id="avantaj-baslik" className="text-h2 font-semibold">
              {page.benefitsTitle}
            </h2>
            <p className="mt-5 text-lead text-muted">{page.benefitsLead}</p>
          </Reveal>
          <ul className="mt-14 grid gap-4 md:grid-cols-3 lg:gap-5">
            {page.benefits.map((b, i) => (
              <li key={b.title} className="flex">
                <Reveal delay={i * 0.07} className="flex w-full">
                  <div className="group w-full rounded-[1.75rem] bg-paper p-7 ring-1 ring-line transition-[transform,box-shadow] duration-300 ring-inset hover:-translate-y-1 hover:shadow-lift sm:p-8">
                    <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-sky text-white shadow-[0_12px_24px_-12px_rgb(20_102_214/0.8)] transition-transform duration-300 group-hover:-rotate-6">
                      <Icon name={b.icon} className="size-7" />
                    </span>
                    <h3 className="mt-6 text-h3 font-semibold">{b.title}</h3>
                    <p className="mt-2 text-muted">{b.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Çağrı */}
      <section
        aria-labelledby="cta-baslik"
        className="relative isolate overflow-hidden bg-brand py-section text-white"
      >
        <svg
          aria-hidden
          className="absolute -top-1/3 -right-1/4 -z-10 h-[160%] text-white/10"
          viewBox="0 0 600 600"
          fill="none"
        >
          <circle cx="300" cy="300" r="290" stroke="currentColor" strokeWidth="2" />
          <circle cx="300" cy="300" r="210" stroke="currentColor" strokeWidth="2" />
          <circle cx="300" cy="300" r="130" stroke="currentColor" strokeWidth="2" />
        </svg>
        <Container>
          <Reveal className="max-w-3xl">
            <h2 id="cta-baslik" className="text-h2 font-semibold">
              {page.ctaTitle}
            </h2>
            <p className="mt-5 max-w-xl text-lead text-white/80">{page.ctaText}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/iletisim#teklif" variant="secondary" size="lg">
                {page.ctaPrimary}
              </Button>
              <Button href={whatsappUrl(page.whatsappMessage)} variant="whatsapp" size="lg">
                {page.ctaWhatsapp}
              </Button>
              <Button
                href={contact.phone.href}
                variant="ghost"
                size="lg"
                className="text-white ring-1 ring-white/30 ring-inset hover:bg-white/10"
              >
                {contact.phone.display}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
