"use client"

import Image from "next/image"
import { ArrowDown, ArrowRight } from "lucide-react"
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon"
import { hero } from "@/content/home"
import { products } from "@/content/products"
import { whatsappUrl } from "@/content/site"
import { cn } from "@/lib/utils"

const items = hero.words.map((w) => {
  const product = products.find((p) => p.slug === w.product)!
  return { ...w, product, image: "image" in w ? w.image : product.image }
})
const N = items.length
/** Her sahnenin kaydırma payı (ekran yüksekliği cinsinden) */
const SCENE_SVH = 80
/** Kaydırma olmadan sahnelerin kendiliğinden geçiş süresi */
const AUTO_MS = 2000

/**
 * Hero: ekrana sabitlenen tam ekran fotoğraf sahneleri.
 *
 * - Bölüm N sahne boyu uzundur; içindeki sahne `sticky` ile ekranda kalır.
 * - Kaydırdıkça Araç → Ev → Sağlık → İş sahnesi gelir: fotoğraf, başlıktaki
 *   kelime ve açıklama değişir. Alttaki ince çizgiler ilerlemeyi gösterir.
 * - Kaydırılmasa da sahneler AUTO_MS'de bir kendiliğinden geçer; alttaki çizgi
 *   sıradaki geçişe kalan süreyi doldurarak gösterir. Hero ekranda değilken veya
 *   sekme arka plandayken durur.
 * - Yazılar sol altta, fotoğrafın alttan koyulaşan kısmında durur.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  /** İlk kelime değişti mi (çizginin ilk açılıştaki gecikmesi daha uzun) */
  const [changed, setChanged] = useState(false)
  /** Hero görünür değilse veya sekme gizliyse otomatik geçiş durur */
  const [paused, setPaused] = useState(false)
  /** Ziyaretçi görsele basıp durdurdu mu (açıklamayı okumak için); tekrar basınca devam */
  const [held, setHeld] = useState(false)

  /** Görsele basınca durdur/devam; buton ve linklere basılınca değil */
  const onStageClick = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return
    setHeld((h) => !h)
  }

  const show = (i: number) => {
    setIndex(i)
    if (i !== 0) setChanged(true)
  }

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame = 0
    /** Son kaydırma sahnesi: yalnız kaydırma başka sahneye geçince değiştir, otomatik geçişi ezme */
    let lastScrollScene = -1
    const update = () => {
      frame = 0
      const scrollable = el.offsetHeight - window.innerHeight
      const total = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (scrollable || 1)))
      const pos = total * N
      const i = Math.min(N - 1, Math.floor(pos))
      el.style.setProperty("--p", Math.min(1, pos - i).toFixed(4))
      el.style.setProperty("--total", total.toFixed(4))
      if (i !== lastScrollScene) {
        const first = lastScrollScene === -1
        lastScrollScene = i
        if (!first || i !== 0) {
          setIndex(i)
          if (i !== 0) setChanged(true)
        }
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  /** Görünürlük: hero ekran dışındayken veya sekme gizliyken otomatik geçişi durdur */
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let visible = true
    const sync = () => setPaused(!visible || document.hidden)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    io.observe(el)
    document.addEventListener("visibilitychange", sync)
    return () => {
      io.disconnect()
      document.removeEventListener("visibilitychange", sync)
    }
  }, [])

  /** Otomatik geçiş: her sahne değişiminde süre baştan başlar */
  useEffect(() => {
    if (paused || held) return
    const t = window.setTimeout(() => {
      setIndex((index + 1) % N)
      setChanged(true)
    }, AUTO_MS)
    return () => window.clearTimeout(t)
  }, [index, paused, held])

  const current = items[index]

  return (
    <section
      ref={ref}
      aria-labelledby="hero-baslik"
      className="hero hero-track relative bg-ink"
      style={{ "--extra": (N - 1) * SCENE_SVH } as CSSProperties}
    >
      <div
        className="hero-stage sticky top-[4.5rem] overflow-hidden text-white"
        onClick={onStageClick}
      >
        {/* Fotoğraflar */}
        <div className="absolute inset-0">
          {items.map((it, i) => (
            <div
              key={it.product.slug}
              data-active={i === index || undefined}
              className={cn(
                "hero-scene absolute inset-0 transition-opacity duration-[900ms] ease-out",
                i === index ? "opacity-100" : "opacity-0",
              )}
            >
              <Image
                src={it.image.src}
                alt={i === index ? it.image.alt : ""}
                fill
                sizes="100vw"
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "low"}
                className="hero-bg object-cover"
              />
            </div>
          ))}
          {/* Okunaklılık: alttan ve soldan koyulaşma */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-ink/15 to-transparent" />
        </div>

        <Container className="relative flex h-full flex-col justify-end pb-6 max-sm:pb-10 lg:pb-14">
          <div data-enter className="max-w-[46rem]">
            <h1 id="hero-baslik" className="sr-only">
              {hero.srTitle}
            </h1>

            <p className="flex animate-fade-up items-center gap-3 text-xs font-extralight tracking-[0.22em] text-white/80 uppercase sm:text-sm">
              <span className="tabular-nums">0{index + 1}</span>
              <span aria-hidden className="h-px w-8 bg-white/40" />
              <span key={current.product.slug} className="animate-fade-up">
                {current.product.short}
              </span>
            </p>

            <p
              aria-hidden
              className="mt-5 text-[clamp(3.125rem,1.6rem+5.2vw,6.5rem)] leading-[1] font-semibold tracking-[-0.045em]"
            >
              <span className="line-mask">
                <span className="block animate-line-up" style={{ animationDelay: "0.1s" }}>
                  <span key={current.word} className="block animate-word-in">
                    {current.word}
                  </span>
                </span>
              </span>
              <span className="relative block w-fit">
                <span className="line-mask">
                  <span
                    className="block animate-line-up text-silver"
                    style={{ animationDelay: "0.2s" }}
                  >
                    {hero.titleAfter}
                  </span>
                </span>
                {/* Fırça çizgisi: kelime her değiştiğinde soldan sağa, kalından inceye çizilir */}
                <svg
                  key={current.word}
                  aria-hidden
                  className="hero-underline absolute -bottom-[0.18em] left-0 h-[0.26em] w-full text-accent"
                  style={{ animationDelay: changed ? "0.3s" : "0.9s" }}
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 12.5 C 70 1.5, 150 2, 299 9.5 C 150 6.5, 72 9.5, 6 18 C 2.5 18.5, 1 14, 4 12.5 Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </p>

            <p
              key={current.product.slug}
              className="mt-5 min-h-[5.1em] max-w-[36rem] animate-fade-up text-body font-light text-white/75 sm:text-lead"
            >
              {current.product.description}
            </p>

            <div
              className="mt-6 flex animate-fade-up flex-wrap gap-3 max-sm:mt-8 max-sm:grid max-sm:grid-cols-2"
              style={{ animationDelay: "0.35s" }}
            >
              <Button href="/iletisim#teklif" size="lg" className="max-sm:px-3">
                {hero.primaryCta}
                <ArrowRight
                  className="size-4 transition-transform group-hover/btn:translate-x-0.5 max-sm:hidden"
                  aria-hidden
                />
              </Button>
              <Button
                href={whatsappUrl()}
                variant="ghost"
                size="lg"
                className="text-white ring-1 ring-white/40 ring-inset hover:bg-white hover:text-ink max-sm:px-3"
              >
                <WhatsAppIcon className="size-4" />
                <span className="sm:hidden">WhatsApp</span>
                <span className="max-sm:hidden">{hero.whatsappCta}</span>
              </Button>
            </div>
          </div>

          {/* Sahne adları: aktif sahne beyaz, tıklayınca o sahneye geçer */}
          <div className="mt-10 flex items-end gap-8 max-sm:hidden lg:mt-14">
            <ol className="grid flex-1 grid-cols-4 gap-3 sm:gap-6" aria-label="Hizmetler">
              {items.map((it, i) => (
                <li key={it.product.slug}>
                  <button
                    type="button"
                    onClick={() => show(i)}
                    aria-current={i === index ? "step" : undefined}
                    aria-label={it.product.short}
                    className={cn(
                      "block min-h-11 w-full pb-1 text-left text-[0.6875rem] font-medium tracking-[0.14em] uppercase transition-colors",
                      i === index ? "text-white" : "text-white/45 hover:text-white/80",
                    )}
                  >
                    <span className="block truncate max-sm:hidden">{it.product.title}</span>
                  </button>
                </li>
              ))}
            </ol>
            <span className="hero-hint hidden items-center gap-2 pb-3 text-[0.6875rem] font-medium tracking-[0.14em] text-white/60 uppercase md:inline-flex">
              <ArrowDown className="size-3.5 animate-bounce" aria-hidden />
              Kaydır
            </span>
          </div>
        </Container>
      </div>
    </section>
  )
}
