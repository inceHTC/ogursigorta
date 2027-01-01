"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, ChevronDown, Clock, Menu, Phone, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Icon } from "@/components/ui/icon"
import { Logo } from "@/components/ui/logo"
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon"
import { products, serviceGroups } from "@/content/products"
import { contact, nav, whatsappUrl } from "@/content/site"
import { lockScroll } from "@/lib/smooth-scroll"
import { cn } from "@/lib/utils"

/** Açılır menüyü (mega menü) taşıyan menü öğesi */
const SERVICES_HREF = "/hizmetler"
const groups = serviceGroups.map((g) => ({ ...g, items: products.filter((p) => p.group === g.id) }))

/**
 * Sabit header. Kaydırınca küçülür, arka planı bulanıklaşır ve gölge alır.
 * Animasyon kütüphanesi kullanmaz (her sayfada yüklendiği için).
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  // Masaüstü açılır menü
  const [mega, setMega] = useState(false)
  const megaRef = useRef<HTMLLIElement>(null)
  const megaButtonRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  /** Fareyle üzerine gelinerek açıldığı an (hemen ardından gelen tıklama kapatmasın) */
  const hoverOpenedAt = useRef(0)
  const pathname = usePathname()
  // Mobil menüde hizmetler alt listesi
  const [mobileServices, setMobileServices] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Sayfa değişince açılır menüyü kapat (önceki yoldan farklıysa)
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setMega(false)
  }

  // Açılır menü: Escape ve dışarı tıklama ile kapanır
  useEffect(() => {
    if (!mega) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(false)
        megaButtonRef.current?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      if (!megaRef.current?.contains(e.target as Node)) setMega(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
  }, [mega])

  const openMega = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return
    window.clearTimeout(closeTimer.current)
    setMega((v) => {
      if (!v) hoverOpenedAt.current = Date.now()
      return true
    })
  }
  const closeMegaSoon = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return
    closeTimer.current = window.setTimeout(() => setMega(false), 100)
  }

  // Mobil menü: Escape ile kapanır, açıkken sayfa kaymaz, odak panele geçer
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => window.innerWidth >= 1280 && setOpen(false)
    document.addEventListener("keydown", onKey)
    window.addEventListener("resize", onResize)
    document.documentElement.style.overflow = "hidden"
    lockScroll(true)
    panelRef.current?.querySelector<HTMLElement>("a")?.focus()
    return () => {
      document.removeEventListener("keydown", onKey)
      window.removeEventListener("resize", onResize)
      document.documentElement.style.overflow = ""
      lockScroll(false)
    }
  }, [open])

  return (
    <>
      {/* Klavye kullanıcıları için ilk odak: içeriğe atla */}
      <a
        href="#icerik"
        className="sr-only rounded-control bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
      >
        İçeriğe geç
      </a>
      {/* Bilgi şeridi: kaydırınca yukarıda kalır */}
      <aside
        aria-label="İletişim bilgileri"
        className="hidden bg-ink text-sm text-white/75 md:block"
      >
        <Container className="flex h-9 items-center gap-6">
          {contact.hours.map((h) => (
            <span key={h.days} className="inline-flex items-center gap-2">
              <Clock className="size-3.5" aria-hidden />
              {h.days}: {h.time}
            </span>
          ))}
          <a
            href={contact.phone.href}
            className="ml-auto inline-flex h-full items-center gap-2 font-semibold text-white hover:text-sky-soft"
          >
            <Phone className="size-3.5" aria-hidden />
            {contact.phone.display}
          </a>
        </Container>
      </aside>
      <header
        className={cn(
          "sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300",
          scrolled || open
            ? "bg-paper/85 shadow-header backdrop-blur-xl backdrop-saturate-150"
            : "bg-paper",
        )}
      >
        <Container className={cn("flex h-[4.5rem] items-center gap-3 sm:gap-6")}>
          <Logo eager />

          <nav aria-label="Ana menü" className="ml-auto hidden xl:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) =>
                item.href === SERVICES_HREF ? (
                  <li
                    key={item.href}
                    ref={megaRef}
                    onPointerEnter={openMega}
                    onPointerLeave={closeMegaSoon}
                  >
                    <button
                      ref={megaButtonRef}
                      type="button"
                      aria-expanded={mega}
                      aria-controls="hizmetler-menu"
                      onClick={() => {
                        // Aç/kapa. Fareyle üzerine gelip hemen tıklayınca (menü
                        // zaten yeni açıldıysa) kapatma, açık tut.
                        if (Date.now() - hoverOpenedAt.current < 600) setMega(true)
                        else setMega((v) => !v)
                        hoverOpenedAt.current = 0
                      }}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-control px-3 py-2 text-[0.9375rem] font-semibold whitespace-nowrap transition-colors",
                        mega
                          ? "bg-sky-wash text-brand-strong"
                          : "text-ink-soft hover:bg-ink/5 hover:text-ink",
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden
                        className={cn(
                          "size-4 transition-transform duration-300",
                          mega && "rotate-180",
                        )}
                      />
                    </button>
                    <MegaMenu open={mega} onNavigate={() => setMega(false)} />
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="rounded-control px-3 py-2 text-[0.9375rem] font-semibold whitespace-nowrap text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-0.5 sm:gap-2 xl:ml-0">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp'tan yazın"
              className="grid size-11 place-items-center rounded-control text-whatsapp transition-colors hover:bg-whatsapp/10"
            >
              <WhatsAppIcon className="size-6" />
            </a>
            <a
              href={contact.phone.href}
              aria-label={`Bizi arayın: ${contact.phone.display}`}
              className="grid size-11 place-items-center rounded-control text-ink transition-colors hover:bg-ink/5 sm:hidden"
            >
              <Phone className="size-5" aria-hidden />
            </a>
            <a
              href={contact.phone.href}
              className="hidden items-center gap-2 rounded-control px-3 py-2 text-[0.9375rem] font-bold whitespace-nowrap text-ink hover:bg-ink/5 2xl:inline-flex"
            >
              <Phone className="size-4 text-brand" aria-hidden />
              Hemen arayın
            </a>
            <Button href="/iletisim#teklif" className="hidden sm:inline-flex">
              Ücretsiz teklif al
            </Button>
            <button
              ref={toggleRef}
              type="button"
              className="grid size-11 place-items-center rounded-control text-ink hover:bg-ink/5 xl:hidden"
              aria-expanded={open}
              aria-controls="mobil-menu"
              aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <X className="size-6" aria-hidden />
              ) : (
                <Menu className="size-6" aria-hidden />
              )}
            </button>
          </div>
        </Container>

        <div
          id="mobil-menu"
          ref={panelRef}
          hidden={!open}
          className="h-[calc(100vh-4.5rem)] overflow-y-auto supports-[height:100dvh]:h-[calc(100dvh-4.5rem)] border-t border-line bg-white xl:hidden"
        >
          <Container className="flex flex-col gap-8 py-8">
            <nav aria-label="Mobil menü">
              <ul className="flex flex-col">
                {nav.map((item) =>
                  item.href === SERVICES_HREF ? (
                    <li key={item.href} className="border-b border-line">
                      <button
                        type="button"
                        aria-expanded={mobileServices}
                        aria-controls="mobil-hizmetler"
                        onClick={() => setMobileServices((v) => !v)}
                        className="flex w-full items-center justify-between py-4 text-2xl font-semibold tracking-tight text-ink"
                      >
                        {item.label}
                        <ChevronDown
                          aria-hidden
                          className={cn(
                            "size-6 text-muted transition-transform duration-300",
                            mobileServices && "rotate-180",
                          )}
                        />
                      </button>
                      <div id="mobil-hizmetler" hidden={!mobileServices} className="pb-5">
                        {groups.map((g) => (
                          <div key={g.id} className="mt-3 first:mt-0">
                            <p className="text-sm font-medium text-muted">{g.label}</p>
                            <ul className="mt-1">
                              {g.items.map((p) => (
                                <li key={p.slug}>
                                  <Link
                                    href={`/hizmetler/${p.slug}`}
                                    onClick={() => setOpen(false)}
                                    className="flex min-h-11 items-center gap-3 text-[1.0625rem] font-medium text-ink"
                                  >
                                    <Icon name={p.icon} className="size-5 text-brand" />
                                    {p.short}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </li>
                  ) : (
                    <li key={item.href} className="border-b border-line">
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block py-4 text-2xl font-semibold tracking-tight text-ink"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>
            <div className="flex flex-col gap-3">
              <Button href="/iletisim#teklif" size="lg" onClick={() => setOpen(false)}>
                Ücretsiz teklif al
              </Button>
              <Button href={whatsappUrl()} variant="whatsapp" size="lg">
                WhatsApp&apos;tan yazın
              </Button>
              <Button href={contact.phone.href} variant="secondary" size="lg">
                <Phone className="size-5" aria-hidden />
                {contact.phone.display}
              </Button>
            </div>
          </Container>
        </div>
      </header>
    </>
  )
}

/** Masaüstü açılır menü: gruplanmış hizmetler + yönlendirme kartı */
function MegaMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  return (
    <div
      id="hizmetler-menu"
      className={cn(
        // Dış kutu tam genişlik ama fareye kapalı: yalnız beyaz kart menüyü açık tutar
        "pointer-events-none absolute inset-x-0 top-full pt-2 transition-[opacity,translate,visibility] duration-150 ease-out",
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
      )}
    >
      <Container>
        <div className="pointer-events-auto grid grid-cols-[repeat(4,minmax(0,1fr))_17.5rem] gap-8 rounded-[1.75rem] bg-white p-8 shadow-[0_32px_64px_-24px_rgb(16_32_29/0.35)] ring-1 ring-line">
          {groups.map((g) => (
            <div key={g.id}>
              <p className="text-sm font-medium text-muted">{g.label}</p>
              <ul className="mt-3 space-y-1">
                {g.items.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/hizmetler/${p.slug}`}
                      onClick={onNavigate}
                      className="group -mx-3 flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-paper"
                    >
                      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-sky-wash text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                        <Icon name={p.icon} className="size-[1.125rem]" />
                      </span>
                      <span className="leading-snug">
                        <span className="block text-[0.9375rem] font-semibold text-ink">
                          {p.title}
                        </span>
                        <span className="mt-0.5 block text-sm text-muted">{p.tagline}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col rounded-2xl bg-ink p-6 text-white">
            <p className="text-xl leading-snug font-semibold tracking-tight">
              Hangi sigortaya ihtiyacınız olduğundan emin değil misiniz?
            </p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/70">
              İhtiyacınızı yazın, seçenekleri birlikte değerlendirelim.
            </p>
            <div className="mt-auto pt-6">
              <Button
                href={whatsappUrl(
                  "Merhaba, hangi sigortanın bana uygun olduğunu öğrenmek istiyorum.",
                )}
                variant="whatsapp"
                className="w-full"
              >
                WhatsApp&apos;tan yazın
              </Button>
            </div>
          </div>

          <div className="col-span-4 -mt-2 border-t border-line pt-5">
            <Link
              href={SERVICES_HREF}
              onClick={onNavigate}
              className="group inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-brand"
            >
              Tüm hizmetler
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </Container>
    </div>
  )
}
