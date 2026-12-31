import { Reveal } from "@/components/motion/reveal"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { contact, whatsappUrl } from "@/content/site"

/** Sayfa sonu çağrı bandı (marka mavisi) */
export function CtaBand({
  title = "Sigortanız için doğru çözümü birlikte bulalım",
  text = "İhtiyacınızı anlatın, birden fazla şirketin teklifini karşılaştırıp size sunalım.",
}: {
  title?: string
  text?: string
}) {
  return (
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
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-lead text-white/80">{text}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/iletisim#teklif" variant="secondary" size="lg">
              Ücretsiz teklif al
            </Button>
            <Button href={whatsappUrl()} variant="whatsapp" size="lg">
              WhatsApp&apos;tan yazın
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
  )
}
