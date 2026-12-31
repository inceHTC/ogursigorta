import { cacheLife } from "next/cache"
import Link from "next/link"
import { ArrowUp, Clock, Mail, MapPin, PhoneCall } from "lucide-react"
import { Container } from "@/components/ui/container"
import { EmailLink } from "@/components/ui/email-link"
import { Logo } from "@/components/ui/logo"
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon"
import { products } from "@/content/products"
import { contact, legalLinks, site, whatsappUrl } from "@/content/site"

async function copyrightYear() {
  "use cache"
  cacheLife("days")
  return new Date().getFullYear()
}

const corporate = [
  { label: "Neden Ogür Sigorta?", href: "/neden-biz" },
  { label: "Nasıl çalışıyoruz", href: "/#nasil-calisiyoruz" },
  { label: "Anlaşmalı şirketler", href: "/acentelikler" },
  { label: "Sigorta rehberi", href: "/rehber" },
  { label: "İletişim", href: "/iletisim" },
  { label: "Ücretsiz teklif al", href: "/iletisim#teklif" },
]

export async function Footer() {
  const year = await copyrightYear()

  return (
    <footer className="relative isolate overflow-hidden bg-ink text-white/70">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand/25 blur-[120px]"
      />

      <Container className="grid gap-12 pt-20 pb-14 lg:grid-cols-[1.35fr_1fr_1fr_0.9fr] lg:gap-10">
        {/* Marka ve iletişim */}
        <div className="max-w-sm">
          <Logo onDark />
          <p className="mt-6 leading-relaxed">
            Otuz yılı aşkın deneyimle bireysel ve kurumsal müşterilerimize, anlaşmalı 20 sigorta
            şirketinin teklifini karşılaştırarak danışmanlık veriyoruz.
          </p>
          <div className="mt-8 flex flex-col gap-2.5">
            <a
              href={contact.phone.href}
              className="group inline-flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10 transition-colors ring-inset hover:bg-white/10"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-brand text-white">
                <PhoneCall className="size-4" aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-white/70">Telefon</span>
                <span className="block font-semibold text-white">{contact.phone.display}</span>
              </span>
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10 transition-colors ring-inset hover:bg-white/10"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-whatsapp text-white">
                <WhatsAppIcon className="size-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-white/70">WhatsApp</span>
                <span className="block font-semibold text-white">{contact.whatsapp.display}</span>
              </span>
            </a>
          </div>
        </div>

        <FooterList title="Hizmetlerimiz">
          {products.map((p) => (
            <li key={p.slug}>
              <FooterLink href={`/hizmetler/${p.slug}`}>{p.short}</FooterLink>
            </li>
          ))}
        </FooterList>

        <FooterList title="Kurumsal">
          {corporate.map((l) => (
            <li key={l.href}>
              <FooterLink href={l.href}>{l.label}</FooterLink>
            </li>
          ))}
        </FooterList>

        <div className="space-y-10">
          <FooterList title="Ofis">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-sky-200" aria-hidden />
              <span>{contact.address.full}</span>
            </li>
            {contact.hours.map((h) => (
              <li key={h.days} className="flex gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-sky-200" aria-hidden />
                <span>
                  {h.days}
                  <br />
                  {h.time}
                </span>
              </li>
            ))}
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-sky-200" aria-hidden />
              <EmailLink className="text-white/80 hover:text-white" />
            </li>
          </FooterList>
          <FooterList title="Yasal">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <FooterLink href={l.href}>{l.label}</FooterLink>
              </li>
            ))}
          </FooterList>
        </div>
      </Container>

      <Container className="flex flex-col gap-4 border-t border-white/10 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <p>
            © {year} {site.legalName} Tüm hakları saklıdır.
          </p>
          {/* Geliştirici imzası (koyu zemin için beyaz) */}
          <div
            className="flex items-baseline gap-1.5 text-[15px] leading-none text-white/45"
            style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
          >
            <span>Tasarım ve geliştirme:</span>
            <a
              href="https://butiqyazilim.com.tr/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Butiq Yazılım"
              className="inline-flex items-baseline text-base leading-none tracking-[-0.3px] no-underline"
            >
              <span className="font-bold text-white">butiq</span>
              <span className="mx-[2px] font-bold text-[#f5a300]">.</span>
              <span className="font-normal text-white/80">yazılım</span>
            </a>
          </div>
        </div>
        <a
          href="#icerik"
          className="group inline-flex min-h-11 items-center gap-2 self-end font-semibold text-white/80 hover:text-white sm:self-auto"
        >
          Yukarı çık
          <span className="grid size-8 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-white/20">
            <ArrowUp className="size-4" aria-hidden />
          </span>
        </a>
      </Container>
    </footer>
  )
}

function FooterList({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-semibold tracking-wide text-white">{title}</h2>
      <ul className="mt-5 flex flex-col gap-3 text-[0.9375rem]">{children}</ul>
    </div>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="transition-colors hover:text-white">
      {children}
    </Link>
  )
}
