import type { Metadata } from "next"
import { PhoneCall } from "lucide-react"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { Contact } from "@/components/sections/contact"
import { Quote } from "@/components/sections/quote"
import { Container } from "@/components/ui/container"
import { JsonLd } from "@/components/ui/json-ld"
import { contactSection as c } from "@/content/home"
import { contact, site } from "@/content/site"

export const metadata: Metadata = {
  title: "İletişim",
  description: `Ogür Sigorta iletişim bilgileri: telefon ${contact.phone.display}, WhatsApp, e-posta, ofis adresi ve çalışma saatleri. Ücretsiz teklif için bize ulaşın.`,
  alternates: { canonical: "/iletisim" },
}

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "İletişim",
          url: `${site.url}/iletisim`,
          about: { "@id": `${site.url}/#agency` },
        }}
      />
      <section
        aria-labelledby="sayfa-baslik"
        className="hero relative isolate overflow-hidden bg-surface"
      >
        <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
        <Container className="pt-10 pb-16 sm:pt-14">
          <Breadcrumbs items={[{ label: "İletişim", href: "/iletisim" }]} />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink-soft shadow-sm ring-1 ring-line">
                <PhoneCall className="size-4 text-brand" aria-hidden />
                {c.kicker}
              </p>
              <h1
                id="sayfa-baslik"
                className="mt-6 text-[clamp(2.75rem,1.5rem+4.6vw,5.5rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-ink"
              >
                {c.title}
              </h1>
            </div>
            <p className="max-w-xl text-lead text-muted">{c.lead}</p>
          </div>
        </Container>
      </section>
      <Contact withHeading={false} />
      <Quote />
    </>
  )
}
