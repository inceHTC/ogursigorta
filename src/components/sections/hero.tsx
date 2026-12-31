"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, CircleCheck, Pause, Play, ShieldCheck } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/ui/container"
import { Icon } from "@/components/ui/icon"
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon"
import { hero } from "@/content/home"
import { insurers } from "@/content/insurers"
import { products } from "@/content/products"
import { whatsappUrl } from "@/content/site"
import { cn } from "@/lib/utils"

const items = hero.words.map((w) => ({
  ...w,
  product: products.find((p) => p.slug === w.product)!,
}))
const N = items.length
/** Güven satırındaki logo yuvarlakları */
const stack = insurers.filter((i) => i.logo).slice(0, 4)
const INTERVAL = 3200

/**
 * Hero: solda başlık, sağda katmanlı kompozisyon.
 *
 * - Başlıktaki kelime, büyük fotoğraf ve "teklifiniz hazır" kartı birkaç
 *   saniyede bir birlikte değişir (durdurma düğmesi var, WCAG 2.2.2).
 * - Kartlar hafifçe süzülür; sayfa kaydırıldıkça her katman farklı hızda
 *   kayar (--s: 0→1, JS yazar, dönüşümleri CSS hesaplar).
 * - Sunucu HTML'i ilk hâli gösterir; hareket azaltma tercihinde döngü ve
 *   hareketler kapanır.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduce, setReduce] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduce(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  // Döngü: sekme görünürken ve hero ekrandayken. Hareket azaltma açıkken de
  // kelime değişir (içerik değişimi); yalnız geçiş animasyonları anlık olur.
  // Birçok telefonda pil tasarrufu bu tercihi otomatik açtığı için şart.
  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => {
      const el = ref.current
      const visible = el ? el.getBoundingClientRect().bottom > 0 : true
      if (document.visibilityState === "visible" && visible) setIndex((i) => (i + 1) % N)
    }, INTERVAL)
    return () => window.clearInterval(id)
  }, [paused])

  // Kaydırma → --s (yalnız hero görünürken)
  useEffect(() => {
    if (reduce) return
    const el = ref.current
    if (!el) return
    let frame = 0
    const update = () => {
      frame = 0
      const h = el.offsetHeight || 1
      const s = Math.min(1, Math.max(0, window.scrollY / h))
      el.style.setProperty("--s", s.toFixed(4))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
    }
  }, [reduce])

  const current = items[index]

  return (
    <section
      ref={ref}
      aria-labelledby="hero-baslik"
      data-paused={paused || reduce ? "true" : undefined}
      className="hero relative isolate overflow-hidden bg-surface"
    >
      {/* Zemin: yavaş hareket eden renk lekeleri + noktalı doku */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div className="hero-blob absolute -top-32 right-[-10%] size-[38rem] rounded-full bg-sky/25 blur-[110px]" />
        <div className="hero-blob hero-blob-2 absolute top-1/3 -left-40 size-[30rem] rounded-full bg-brand/15 blur-[110px]" />
        <div className="hero-dots absolute inset-0" />
      </div>

      <Container className="grid gap-8 pt-10 pb-16 sm:pt-14 lg:min-h-[calc(100svh-6.75rem)] lg:grid-cols-[1fr_1.05fr] lg:grid-rows-[auto_auto] lg:content-center lg:gap-x-10 lg:gap-y-8 lg:py-12">
        {/* Metin (mobilde: başlık → görsel → butonlar sırası) */}
        <div className="relative z-10 max-w-[38rem] lg:col-start-1 lg:row-start-1 lg:self-end">
          <h1 id="hero-baslik" className="sr-only">
            {hero.srTitle}
          </h1>
          <p
            className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-white/70 py-1 pr-3 pl-1 text-xs font-medium text-muted ring-1 ring-line backdrop-blur"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="grid size-5 place-items-center rounded-full bg-gradient-to-br from-brand to-sky text-white">
              <ShieldCheck className="size-3" aria-hidden />
            </span>
            {hero.kicker}
          </p>

          <p
            aria-hidden
            className="mt-6 text-[clamp(3.25rem,1.4rem+5.4vw,6.5rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-ink max-sm:text-[clamp(3.5rem,19vw,5.75rem)]"
          >
            <span className="line-mask">
              <span className="block animate-line-up" style={{ animationDelay: "0.12s" }}>
                <span key={current.word} className="hero-word block animate-word-in">
                  {current.word}
                </span>
              </span>
            </span>
            <span className="line-mask">
              <span
                className="relative block w-fit animate-line-up"
                style={{ animationDelay: "0.22s" }}
              >
                {hero.titleAfter}
                {/* El çizimi vurgu çizgisi */}
                <svg
                  className="hero-underline absolute -bottom-[0.12em] left-0 h-[0.22em] w-[92%] text-sky"
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path
                    d="M3 14 C 70 4, 150 4, 297 10"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    pathLength="1"
                  />
                </svg>
              </span>
            </span>
          </p>

          {/* Açıklama animasyonsuz: sunucu HTML'iyle hemen çizilir (LCP) */}
          <p className="mt-6 max-w-[32rem] text-lead text-muted max-sm:text-body">{hero.lead}</p>
        </div>

        {/* Butonlar ve kısa bilgiler: mobilde görselin altında */}
        <div className="relative z-10 order-last max-w-[38rem] lg:order-none lg:col-start-1 lg:row-start-2 lg:self-start">
          <div className="flex animate-fade-up gap-2.5 sm:gap-3" style={{ animationDelay: "0.5s" }}>
            <Button href="/iletisim#teklif" size="lg" className="max-sm:h-12 max-sm:px-5">
              {hero.primaryCta}
              <ArrowRight
                className="size-5 transition-transform group-hover/btn:translate-x-0.5 max-sm:hidden"
                aria-hidden
              />
            </Button>
            <Button
              href={whatsappUrl()}
              variant="secondary"
              size="lg"
              className="max-sm:h-12 max-sm:px-5"
            >
              <WhatsAppIcon className="size-5 text-whatsapp" />
              <span className="sm:hidden">WhatsApp</span>
              <span className="max-sm:hidden">{hero.whatsappCta}</span>
            </Button>
          </div>

          {/* Güven satırı: anlaşmalı şirket logoları */}
          <Link
            href="/acentelikler"
            className="group mt-8 flex w-fit animate-fade-up items-center gap-4 lg:mt-10"
            style={{ animationDelay: "0.55s" }}
          >
            <span className="flex -space-x-2.5">
              {stack.map((l) => (
                <span
                  key={l.name}
                  className="grid h-11 w-[4.25rem] place-items-center overflow-hidden rounded-xl bg-white px-2 shadow-[0_4px_12px_-4px_rgb(19_34_61/0.25)] ring-1 ring-line transition-transform group-hover:-translate-y-0.5 max-sm:w-14"
                >
                  <Image
                    src={l.logo!}
                    alt=""
                    width={60}
                    height={24}
                    className="h-auto max-h-5 w-auto max-w-full object-contain"
                  />
                </span>
              ))}
              <span className="grid h-11 w-12 place-items-center rounded-xl bg-ink text-xs font-semibold text-white ring-1 ring-ink">
                +{insurers.length - stack.length}
              </span>
            </span>
            <span className="text-[0.9375rem] leading-snug">
              <span className="block font-semibold text-ink">
                {insurers.length} anlaşmalı sigorta şirketi
              </span>
              <span className="block text-sm text-muted transition-colors group-hover:text-brand">
                Tümünü görün
              </span>
            </span>
          </Link>

          <ul
            className="mt-6 flex animate-fade-up flex-wrap gap-x-6 gap-y-2.5 text-[0.9375rem] text-muted"
            style={{ animationDelay: "0.65s" }}
          >
            {hero.facts.map((f) => (
              <li key={f} className="inline-flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-sky-wash text-brand">
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Kompozisyon: tek fotoğraf ve bir kart */}
        <div className="relative mx-auto w-full max-w-[36rem] pb-28 sm:pb-32 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:max-w-none lg:self-center lg:pr-6">
          <div className="hero-layer-a animate-pop relative aspect-[4/3.4] overflow-hidden rounded-[2.25rem] bg-stone shadow-[0_50px_100px_-40px_rgb(19_34_61/0.5)] ring-1 ring-white/60 lg:aspect-[4/3.6]">
            {items.map((it, i) => (
              <Image
                key={it.product.slug}
                src={it.product.image.src}
                alt={i === index ? it.product.image.alt : ""}
                fill
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 36rem, 92vw"
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "low"}
                className={cn(
                  "object-cover transition-[opacity,transform] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                  i === index ? "scale-100 opacity-100" : "scale-105 opacity-0",
                )}
              />
            ))}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"
            />

            {/* Durdurma (sağ üst) */}
            <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-pressed={paused}
                aria-label={paused ? "Animasyonları başlat" : "Animasyonları durdur"}
                className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white/90 text-ink shadow-lg ring-1 ring-ink/10 backdrop-blur transition-colors hover:bg-white"
              >
                {paused ? (
                  <Play className="size-4" aria-hidden />
                ) : (
                  <Pause className="size-4" aria-hidden />
                )}
              </button>

            {/* Hizmet adı (alt) */}
            <p
              key={current.product.slug}
              className="absolute bottom-5 left-5 animate-fade-up text-sm font-semibold text-white/90 max-sm:hidden"
            >
              {current.product.short}
            </p>
          </div>

          {/* Kart: teklifiniz hazır (fotoğrafın sağ altından taşar) */}
          <div
            className="hero-layer-c animate-pop absolute right-4 bottom-0 w-[15.5rem] sm:w-[17rem] lg:-right-6"
            style={{ animationDelay: "0.45s" }}
          >
            <div className="hero-float rounded-2xl bg-white/90 p-4 shadow-[0_24px_48px_-20px_rgb(19_34_61/0.4)] ring-1 ring-white/70 backdrop-blur-xl backdrop-saturate-150">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand to-sky text-white">
                  <Icon name={current.product.icon} className="size-5" />
                </span>
                <p
                  key={current.quote}
                  className="animate-fade-up text-[0.9375rem] leading-tight font-semibold text-ink"
                >
                  {current.quote}
                  <span className="block text-sm font-medium text-success">{hero.card.ready}</span>
                </p>
              </div>
              <ul key={index} className="mt-3.5 space-y-2 border-t border-line pt-3.5">
                {hero.card.steps.map((step, i) => (
                  <li
                    key={step}
                    className="hero-step flex items-center gap-2 text-sm text-ink-soft"
                    style={{ animationDelay: `${0.35 + i * 0.35}s` }}
                  >
                    <CircleCheck className="size-4 shrink-0 text-success" aria-hidden />
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
