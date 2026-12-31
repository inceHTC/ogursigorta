import { ArrowUpRight, Clock, Mail, MapPin, Navigation, PhoneCall } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { Container } from "@/components/ui/container"
import { EmailLink } from "@/components/ui/email-link"
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon"
import { contactSection as c } from "@/content/home"
import { contact, mapsLink, whatsappUrl } from "@/content/site"
import { cn } from "@/lib/utils"
import { MapEmbed } from "./map-embed"

const tile =
  "group relative flex items-center gap-5 overflow-hidden rounded-[1.5rem] p-6 ring-1 ring-inset transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:p-7"

/**
 * İletişim: solda üç aksiyon kutusu, sağda harita ve ofis kartı.
 * `withHeading={false}`: /iletisim sayfasında başlık sayfa başında olduğu için gizlenir.
 */
export function Contact({ withHeading = true }: { withHeading?: boolean } = {}) {
  return (
    <section
      id={withHeading ? c.id : undefined}
      aria-labelledby={withHeading ? "iletisim-baslik" : undefined}
      aria-label={withHeading ? undefined : "İletişim kanalları ve ofis"}
      className="bg-paper py-section"
    >
      <Container>
        {withHeading && (
          <Reveal className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink-soft shadow-sm ring-1 ring-line">
                <PhoneCall className="size-4 text-brand" aria-hidden />
                {c.kicker}
              </p>
              <h2 id="iletisim-baslik" className="mt-6 text-h2 font-semibold">
                {c.title}
              </h2>
            </div>
            <p className="text-lead text-muted lg:pb-2">{c.lead}</p>
          </Reveal>
        )}

        <div
          className={cn("grid gap-4 lg:grid-cols-[0.95fr_1.05fr] lg:gap-5", withHeading && "mt-14")}
        >
          {/* Aksiyonlar */}
          <Reveal className="flex flex-col gap-4">
            <a href={contact.phone.href} className={cn(tile, "bg-ink text-white ring-ink")}>
              <span
                aria-hidden
                className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-sky/20 blur-3xl"
              />
              <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl bg-white/10 text-sky-200 ring-1 ring-white/15 ring-inset">
                <PhoneCall className="size-6" aria-hidden />
              </span>
              <span className="relative min-w-0 flex-1">
                <span className="block text-sm font-medium text-white/65">{c.phone.title}</span>
                <span className="mt-0.5 block text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-tight font-semibold tracking-tight">
                  {contact.phone.display}
                </span>
                <span className="mt-1 block text-sm text-white/60">{c.phone.note}</span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="relative size-5 shrink-0 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              />
            </a>

            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(tile, "bg-[#e9f7ef] ring-[#cdebd9]")}
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-whatsapp text-white">
                <WhatsAppIcon className="size-7" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-whatsapp-strong">
                  {c.whatsapp.title}
                </span>
                <span className="mt-0.5 block text-[clamp(1.375rem,1.15rem+0.8vw,1.75rem)] leading-tight font-semibold tracking-tight text-ink">
                  {contact.whatsapp.display}
                </span>
                <span className="mt-1 block text-sm text-muted">{c.whatsapp.note}</span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-5 shrink-0 text-whatsapp transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <div className={cn(tile, "bg-surface ring-line hover:translate-y-0 hover:shadow-none")}>
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-sky-wash text-brand">
                <Mail className="size-6" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-muted">{c.email.title}</span>
                <span className="mt-1 block text-lg font-semibold text-ink">
                  <EmailLink className="hover:text-brand" />
                </span>
              </span>
            </div>
          </Reveal>

          {/* Harita + ofis kartı */}
          <Reveal delay={0.1}>
            <div className="relative min-h-[36rem] overflow-hidden rounded-[1.75rem] ring-1 ring-line ring-inset sm:min-h-[30rem] lg:h-full">
              <MapEmbed />
              <div className="absolute inset-x-3 bottom-3 rounded-[1.25rem] bg-white/95 p-5 shadow-[0_24px_48px_-20px_rgb(19_34_61/0.35)] ring-1 ring-ink/5 backdrop-blur sm:inset-x-5 sm:bottom-5 sm:p-6">
                <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
                  <div className="space-y-3">
                    <p className="flex gap-3">
                      <MapPin className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                      <span>
                        <span className="block text-sm font-medium text-muted">
                          {c.office.title}
                        </span>
                        <span className="block font-semibold text-ink">{contact.address.full}</span>
                      </span>
                    </p>
                    <p className="flex gap-3">
                      <Clock className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden />
                      <span>
                        <span className="block text-sm font-medium text-muted">
                          {c.office.hours}
                        </span>
                        {contact.hours.map((h) => (
                          <span key={h.days} className="block font-semibold text-ink">
                            {h.days}: {h.time}
                          </span>
                        ))}
                      </span>
                    </p>
                  </div>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-control bg-brand px-5 text-[0.9375rem] font-semibold whitespace-nowrap text-white transition-colors hover:bg-brand-strong"
                  >
                    <Navigation className="size-4" aria-hidden />
                    {c.office.directions}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
