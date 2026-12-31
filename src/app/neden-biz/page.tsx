import type { Metadata } from "next"
import { Sparkles } from "lucide-react"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { CtaBand } from "@/components/sections/cta-band"
import { Process } from "@/components/sections/process"
import { WhyUs } from "@/components/sections/why-us"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { whyUs } from "@/content/home"

export const metadata: Metadata = {
  title: whyUs.metaTitle,
  description: whyUs.description,
  alternates: { canonical: "/neden-biz" },
  openGraph: {
    title: `${whyUs.metaTitle} | Ogür Sigorta`,
    description: whyUs.description,
    url: "/neden-biz",
  },
}

/**
 * Neden Biz (ayrı sayfa). Menü ve footer buraya bağlanır; içerik ana
 * sayfadaki bölümle aynıdır
 * (src/content/home.ts → whyUs).
 */
export default function WhyUsPage() {
  return (
    <>
      <section
        aria-labelledby="sayfa-baslik"
        className="hero relative isolate overflow-hidden bg-surface"
      >
        <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
        <Container className="pt-10 pb-16 sm:pt-14 lg:pb-20">
          <Breadcrumbs items={[{ label: "Neden biz?", href: "/neden-biz" }]} />

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="inline-flex animate-fade-up items-center gap-2.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink-soft shadow-sm ring-1 ring-line">
                <Sparkles className="size-4 text-brand" aria-hidden />
                {whyUs.kicker}
              </p>
              <h1
                id="sayfa-baslik"
                className="mt-6 animate-fade-up text-[clamp(2.5rem,1.5rem+4vw,5rem)] leading-[1] font-semibold tracking-[-0.045em] text-ink"
                style={{ animationDelay: "0.08s" }}
              >
                {whyUs.title}
              </h1>
            </div>
            <div className="animate-fade-up" style={{ animationDelay: "0.16s" }}>
              <p className="max-w-xl text-lead text-muted">{whyUs.lead}</p>
              <Button href="/iletisim#teklif" size="lg" className="mt-7">
                {whyUs.cta}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <WhyUs intro={false} />
      <Process />
      <CtaBand />
    </>
  )
}
