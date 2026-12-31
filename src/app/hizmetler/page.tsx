import type { Metadata } from "next"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { ProductGrid } from "@/components/sections/products"
import { Quote } from "@/components/sections/quote"
import { Container } from "@/components/ui/container"
import { servicesIndex } from "@/content/services"

export const metadata: Metadata = {
  title: servicesIndex.title,
  description: servicesIndex.metaDescription,
  alternates: { canonical: "/hizmetler" },
}

export default function ServicesPage() {
  return (
    <>
      <section
        aria-labelledby="sayfa-baslik"
        className="hero relative isolate overflow-hidden bg-surface"
      >
        <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
        <Container className="pt-10 pb-16 sm:pt-14">
          <Breadcrumbs items={[{ label: "Hizmetlerimiz", href: "/hizmetler" }]} />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h1
              id="sayfa-baslik"
              className="text-[clamp(2.75rem,1.5rem+4.6vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-ink"
            >
              {servicesIndex.title}
            </h1>
            <p className="max-w-xl text-lead text-muted">{servicesIndex.lead}</p>
          </div>
        </Container>
      </section>
      <section aria-labelledby="liste-baslik" className="bg-paper py-section">
        <Container>
          <h2 id="liste-baslik" className="sr-only">
            Tüm hizmetler
          </h2>
          <ProductGrid />
        </Container>
      </section>
      <Quote />
    </>
  )
}
