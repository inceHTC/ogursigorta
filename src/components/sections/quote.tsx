import { Check, Phone } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { Container } from "@/components/ui/container"
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon"
import { quote } from "@/content/home"
import { contact, whatsappUrl } from "@/content/site"
import { QuoteForm } from "./quote-form"

const benefits = [
  "Ücretsiz ve sizi hiçbir şeye bağlamaz",
  "20 sigorta şirketinin teklifi tek yerde",
  "Mesai saatlerinde en kısa sürede dönüş",
]

/**
 * Teklif bölümü: solda koyu bilgi paneli, sağda form; tek bir kart.
 * Hizmet sayfalarında başlık ve önceden seçili tür verilebilir.
 */
export function Quote({ title, defaultType }: { title?: string; defaultType?: string } = {}) {
  return (
    <section
      id={quote.id}
      aria-labelledby="teklif-baslik"
      className="scroll-mt-36 bg-paper py-section"
    >
      <Container>
        <Reveal>
          <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_80px_-40px_rgb(19_34_61/0.35)] ring-1 ring-line lg:grid-cols-[0.8fr_1.2fr]">
            {/* Bilgi paneli */}
            <div className="relative isolate flex flex-col overflow-hidden bg-ink p-8 text-white sm:p-10 lg:p-12">
              <div
                aria-hidden
                className="absolute -top-24 -left-24 -z-10 size-72 rounded-full bg-brand/40 blur-3xl"
              />
              <div
                aria-hidden
                className="absolute -right-24 -bottom-24 -z-10 size-72 rounded-full bg-sky/25 blur-3xl"
              />
              <h2
                id="teklif-baslik"
                className="text-[clamp(2rem,1.5rem+2vw,3rem)] leading-[1.05] font-semibold tracking-[-0.035em]"
              >
                {title ?? quote.title}
              </h2>
              <p className="mt-5 text-white/75">{quote.lead}</p>
              <ul className="mt-8 space-y-3.5">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white/10 text-sky-200 ring-1 ring-white/20 ring-inset">
                      <Check className="size-3.5" strokeWidth={3} aria-hidden />
                    </span>
                    <span className="text-white/90">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-10">
                <p className="text-sm font-medium text-white/65">{quote.orWhatsapp}</p>
                <div className="mt-3 grid gap-2.5">
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10 transition-colors ring-inset hover:bg-white/10"
                  >
                    <span className="grid size-9 place-items-center rounded-xl bg-whatsapp">
                      <WhatsAppIcon className="size-5" />
                    </span>
                    <span className="font-semibold">{quote.whatsappCta}</span>
                  </a>
                  <a
                    href={contact.phone.href}
                    className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10 transition-colors ring-inset hover:bg-white/10"
                  >
                    <span className="grid size-9 place-items-center rounded-xl bg-brand">
                      <Phone className="size-4" aria-hidden />
                    </span>
                    <span className="font-semibold">{contact.phone.display}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="p-6 sm:p-10 lg:p-12">
              <QuoteForm defaultType={defaultType} />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
